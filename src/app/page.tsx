import type { Metadata } from "next";
import Link from "next/link";
import { getProjects } from "@/lib/projects";
import { ProjectCard } from "@/components/ProjectCard";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const FEATURED = ["night-board", "channelcheck", "voice-trip-concierge"];

export default function Home() {
  const featured = getProjects().filter((p) => FEATURED.includes(p.slug));
  return (
    <>
      <header className="hero">
        <h1>
          Autonomous agentic ecosystems, <span>built to be trusted.</span>
        </h1>
        <p className="lead">
          LevelUpWorld is an AI research and development company creating secure, auditable
          multi-agent platforms for commercial, industrial, government and banking applications.
        </p>
        <Link className="btn" href="/projects">
          See what we are building
        </Link>
      </header>

      <section aria-labelledby="featured">
        <h2 id="featured">Featured work</h2>
        <div className="grid">
          {featured.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
        <p>
          <Link href="/projects">All projects &rarr;</Link>
        </p>
      </section>

      <section id="research" aria-labelledby="research-h">
        <h2 id="research-h">Research &amp; Development</h2>
        <div className="grid">
          <div className="card">
            <h3>Multi-agent orchestration</h3>
            <p>Planner, worker and reviewer agents coordinating long-running workflows with shared memory and clear task ownership.</p>
          </div>
          <div className="card">
            <h3>Secure tool gateways</h3>
            <p>Policy-enforced access to APIs, data and systems, with least privilege, scoped credentials and human approval gates.</p>
          </div>
          <div className="card">
            <h3>Governance &amp; audit</h3>
            <p>Tamper-evident logs, policy engines and evaluation pipelines aligned to NIST, SOC 2, HIPAA and FedRAMP-style controls.</p>
          </div>
          <div className="card">
            <h3>Evaluation &amp; safety</h3>
            <p>Continuous red-teaming, regression suites and monitoring so agent behavior stays predictable in production.</p>
          </div>
        </div>
      </section>

      <section id="sectors" aria-labelledby="sectors-h">
        <h2 id="sectors-h">Sectors</h2>
        <div className="grid">
          <div className="card">
            <h3>Commercial</h3>
            <p>Sales, support, logistics and e-commerce automation that cuts cycle time.</p>
          </div>
          <div className="card">
            <h3>Industrial</h3>
            <p>Agents for operations, maintenance planning, supply chain and quality workflows.</p>
          </div>
          <div className="card">
            <h3>Government</h3>
            <p>Compliance-first deployments with strong isolation, data residency and traceability.</p>
          </div>
          <div className="card">
            <h3>Banking &amp; finance</h3>
            <p>Risk-aware agents for onboarding, reconciliation, reporting and mortgage workflows.</p>
          </div>
        </div>
      </section>

      <section id="trust" aria-labelledby="trust-h">
        <h2 id="trust-h">Security &amp; Trust</h2>
        <div className="grid">
          <div className="card">
            <h3>Zero-trust by design</h3>
            <p>Multi-tenant isolation, encryption in transit and at rest, secrets management.</p>
          </div>
          <div className="card">
            <h3>Human in the loop</h3>
            <p>Configurable approvals for high-impact actions.</p>
          </div>
          <div className="card">
            <h3>Full observability</h3>
            <p>Every agent decision, tool call and data access is logged and reviewable.</p>
          </div>
        </div>
      </section>

      <section id="contact" aria-labelledby="contact-h">
        <h2 id="contact-h">Contact</h2>
        <p className="lead">
          Partnerships, pilots and research collaboration:{" "}
          <a href="mailto:hello@levelupworld.si">hello@levelupworld.si</a>
        </p>
      </section>
    </>
  );
}
