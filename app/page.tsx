import { lastUpdated } from "@/content/bio";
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
          I am on the executive team at <ExternalLink href="https://eigenlabs.org/">Eigen Labs</ExternalLink> where
          we work on novel coordination technologies. Currently we are working on distributed private
          inference and open collaborative science.
        </p>
        <ul>
          <li>
            <strong>Darkbloom</strong> (co-creator): served{" "}
            <ExternalLink href="https://console.darkbloom.dev/stats">1.5T tokens</ExternalLink> on
            consumer hardware in its first three months.
          </li>
          <li>
            <strong>Yukon</strong> (inception): signed its first three research partners (EF, Poolside, and Lighter).
          </li>
          <li>
            <strong>Commit-Boost</strong> (co-initiator): adopted by more than half of Ethereum’s
            validators, securing $50B+.
          </li>
          <li>
            <strong>EigenLayer</strong> (research → BD → special projects): helped
            grow the protocol to $20B in value.
          </li>
          <li>
            <strong>EigenDA</strong> (General Manager): grew from $0 to $2B in assets and from 0% to 75% market share.
          </li>
        </ul>
      </section>

      <section>
        <p><strong>Past work:</strong> WHO (COVID Policy); ZhenFund (Healthcare Investing)</p>

        <p>
          Fellow at the{" "}
          <ExternalLink href="https://thedrcenter.org/">Decentralization Research Center</ExternalLink>
          . Occasional guest lecturer at{" "}
          <ExternalLink href="https://law.stanford.edu/">Stanford Law School</ExternalLink>.
        </p>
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
        <span>Last updated: {lastUpdated}</span>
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
