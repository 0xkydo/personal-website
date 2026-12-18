"""Read-only verification of the GitHub main to kydo.sh deployment."""
import json
import re
import subprocess
import sys

TEAM = "0xkydos-projects"
PROJECT = "personal-website"


def check(*args):
    result = subprocess.run(args, capture_output=True, text=True, timeout=30)
    if result.returncode:
        raise SystemExit(f"{args[0]} {args[1]} failed. Check access and connectivity.")
    return result.stdout, result.stderr


def pending(message):
    print(message, file=sys.stderr)
    raise SystemExit(2)


def main(sha):
    if not re.fullmatch(r"[0-9a-f]{40}", sha):
        raise SystemExit("Supply the full expected Git commit SHA.")
    output, _ = check("gh", "api", "--hostname", "github.com",
                      f"repos/0xkydo/{PROJECT}/commits/main/status")
    data = json.loads(output)
    if data["sha"] != sha:
        raise SystemExit(f"GitHub main is {data['sha']}, expected {sha}.")
    status = next((s for s in data["statuses"] if s["context"] == "Vercel"), None)
    if not status or status["state"] == "pending":
        pending(f"Awaiting Vercel status for {sha}.")
    if status["state"] != "success":
        raise SystemExit(f"Vercel reported {status['state']} for {sha}.")
    url = status.get("target_url") or ""
    match = re.fullmatch(rf"https://vercel\.com/{TEAM}/{PROJECT}/([a-zA-Z0-9]+)/?", url)
    if not match:
        raise SystemExit("Unexpected Vercel project or status URL. Inspect the commit.")
    expected = "dpl_" + match[1]
    for domain in ("kydo.sh", "www.kydo.sh"):
        out, err = check("vercel", "inspect", domain, "--scope", TEAM, "--no-color")
        report = out + "\n" + err
        fields = dict(re.findall(r"(?m)^[ \t]*(id|name|target|status)[ \t]+(?:● )?(\S+)", report))
        if fields.get("name") != PROJECT or fields.get("target") != "production":
            raise SystemExit(f"Cannot confirm production project for {domain}.")
        if fields.get("status") != "Ready" or not fields.get("id"):
            raise SystemExit(f"Cannot confirm Ready deployment for {domain}.")
        if fields["id"] != expected:
            pending(f"{domain} serves {fields['id']}, expected {expected}.")
        print(f"{domain} serves {expected} (Ready, production)")
    print(f"GitHub main {sha} matches {url}")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit("Usage: python3 verify.py <full-sha>")
    try:
        main(sys.argv[1])
    except (OSError, subprocess.TimeoutExpired, ValueError, KeyError) as error:
        raise SystemExit(f"Verification incomplete: {error}")
