---
name: publish-kydo
description: Test, publish, or verify reviewed kydo.sh personal website changes through 0xkydo/personal-website on GitHub main and its existing automatic Vercel production deployment. Use for this site only.
---

# Publish kydo.sh

The release action is a normal push to GitHub `main`. Vercel automatically builds the repo root in `0xkydos-projects/personal-website` and serves `kydo.sh` and `www.kydo.sh`. Use Vercel only for read-only inspection. Never run a separate deploy, promote, relink, change an alias, add a deploy hook or create a second workflow.

Respect the user's scope. For preview only, stop after local checks. For verification only, skip to release verification. A request to publish the reviewed changes authorizes the main push. Approval of a preview alone does not.

## Identify the release

- Check the repo instructions, `git rev-parse --show-toplevel`, `git worktree list`, `git status -sb`, both staged and unstaged diffs, and fetch and push URLs for origin. Require GitHub `0xkydo/personal-website` for both. The primary checkout can lag behind GitHub and contain unrelated work. Use the checkout serving the reviewed preview. A detached HEAD and missing local `.vercel` are normal.
- Fetch `git fetch origin main` and compare `git rev-parse FETCH_HEAD` with HEAD. Inspect every outgoing commit and its paths. If behind, divergent or mixed with other work, isolate the intended patch on a clean base at the fetched main tip and retest. Preserve the original checkout, staged changes and untracked files. Never force push, reset, clean or stash someone else's work.
- Keep all private essays, drafts, assets, maps, links and generated copies local. Never stage, upload, publish or expose them in previews. Check all outgoing patches, including intermediate commits and assets. Keep secrets, `.env*`, `.vercel`, `old_website/` and unrelated material out. Resolve ambiguous scope before pushing.

## Test and publish

1. Check the actual scripts in package.json. Run `npm test` and `npm run build -- --webpack` on the release candidate using existing dependencies. Isolate the candidate when other edits could affect the results. Investigate failures before publishing. Do not create credentials or install software.
2. For site edits, verify the reviewed route in the built-in browser. Reuse the correct preview or start `npm run dev -- --hostname 127.0.0.1 --port 3000` on an available loopback port. Compare content, links and behavior with the request. Follow repo guidance for visual and sharing checks.
3. Commit only authorized paths or hunks. For fully reviewed tracked files, use `git commit --only -m "..." -- app/page.tsx` with the actual approved paths. For new files, stage only named paths first. For mixed hunks use an isolated index or clean checkout. Avoid bulk staging. Inspect `git diff --check <base> HEAD`, `git log -p <base>..HEAD` and `git status -sb`. Confirm exactly the tested changes, including any new files, and no unrelated commits.
4. Recheck `git ls-remote origin refs/heads/main`. If main moved, reconcile and retest. Record the full candidate SHA. If already published, verify it without another commit or push. Otherwise push once with `git push origin HEAD:refs/heads/main` from the reviewed HEAD. If rejected or interrupted, read the remote tip before any retry. Never bypass branch protection.

## Verify the release

From the repository root, run the bundled read-only check with the full expected commit hash. This example uses the just-pushed HEAD and requires authenticated GitHub and Vercel CLIs.

```sh
python3 .agents/skills/publish-kydo/scripts/verify.py "$(git rev-parse HEAD)"
```

It checks GitHub main, the commit's Vercel status and the production deployment ID behind both domains. Exit 2 means pending or alias propagation. Retry those checks every 10 seconds for up to five minutes. For other errors, inspect the evidence before proceeding. If needed, use `vercel list personal-website --scope 0xkydos-projects -m githubCommitSha=<sha>` and `vercel inspect <deployment-url> --scope 0xkydos-projects`. A prior Ready build alone cannot verify a new push.

Refresh the live route starting at https://kydo.sh/ in the browser. Check the reviewed content and link destinations or affected behavior against the local version. Report the commit link, tests, live URL and any gaps. Distinguish a successful push from a verified release. On failure, diagnose with read-only checks. If settings need changing, report the exact observed and proposed GitHub or Vercel values for review before making any change.
