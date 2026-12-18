import { socials } from "@/content/links";
import SocialIcon from "@/components/SocialIcon";

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default function Home() {
  return (
    <main className="page">
      <header className="page-header">
        <h1 className="page-title">Kydo</h1>
      </header>

      <section>
        <p>
          I build technology to empower the individual. Right now, I’m developing
          tools to reduce friction so people can coordinate more easily in the
          post-AGI world.
        </p>
        <p>
          I’m on the executive team at <ExternalLink href="https://eigenlabs.org/">Eigen Labs</ExternalLink>{" "}
          ($200M+ from a16z &amp; others). We work on distributed private inference and
          open collaborative science.
        </p>
        <ul>
          <li>
            <strong>Darkbloom</strong> (co-creator) served{" "}
            <ExternalLink href="https://console.darkbloom.dev/stats">1.5T tokens</ExternalLink> on
            local AI hardware in its first three months.
          </li>
          <li>
            <strong><ExternalLink href="https://yukon.org/">Yukon</ExternalLink></strong>{" "}
            (inception) builds the open scientific commons for cryptography and beyond.
          </li>
          <li>
            <strong>Commit-Boost</strong> (co-initiator) is HFT infrastructure for half of
            Ethereum’s validators, securing $50B+.
          </li>
        </ul>
      </section>

      <section>
        <p>
          I’m also a fellow at the{" "}
          <ExternalLink href="https://thedrcenter.org/">Decentralization Research Center</ExternalLink>{" "}
          and an occasional guest lecturer at{" "}
          <ExternalLink href="https://law.stanford.edu/">Stanford Law</ExternalLink>.
        </p>

        <p>
          <strong>Past:</strong> WHO (COVID Policy), ZhenFund (Healthcare Investing),
          Stanford School of Medicine (MS)
        </p>
      </section>

      <section>
        <h2>Projects</h2>
        <ul>
          <li>
            <ExternalLink href="https://license.kydo.sh/">Open Model License Dashboard</ExternalLink>
          </li>
          <li>
            <ExternalLink href="https://inkling.kydo.sh/">Inkling 2 Mini Explorer</ExternalLink>
          </li>
          <li>
            <ExternalLink href="https://flow.kydo.sh/">AI Chip Flow Map</ExternalLink>
          </li>
        </ul>
      </section>

      <section>
        <h2>Thoughts</h2>
        <ul>
          <li>
            <ExternalLink href="https://x.com/0xkydo/status/2114733321603129785">
              Cyber and token price
            </ExternalLink>
          </li>
          <li>
            <ExternalLink href="https://x.com/0xkydo/status/2026020594626740652">
              The Forker’s Manifesto for The Intelligence Revolution
            </ExternalLink>
          </li>
        </ul>
      </section>

      <section>
        <h2>Investing</h2>
        <p>
          I invest in founders working at the frontier and help with positioning and
          go-to-market. Co-investments alongside{" "}
          <strong>Paradigm and a16z frontier</strong>.
        </p>
      </section>

      <footer className="footer">
        <nav className="socials" aria-label="Social links">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              title={s.label}
            >
              <SocialIcon name={s.label} />
            </a>
          ))}
        </nav>
      </footer>
    </main>
  );
}
