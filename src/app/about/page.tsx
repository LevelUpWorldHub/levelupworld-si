import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "About Level Up World LLC and LevelUpWorld.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <section aria-labelledby="about">
      <h1 id="about" style={{ fontSize: "2.4rem" }}>About</h1>
      <p className="lead">
        Level Up World LLC, based in Vancouver, Washington, builds secure, human-approved AI agents and
        the tools around them.
      </p>
      <p>
        The projects on this site are built for hackathons and programs. Each one lists what is
        public today: a live demo where one exists, the source on GitHub, and a video on our
        YouTube channel. Where a project has no hosted demo yet, the page says so.
      </p>
      <p>
        Find the code on <a href="https://github.com/LevelUpWorldHub" target="_blank" rel="noopener noreferrer">GitHub</a>{" "}
        and the demos on <a href="https://www.youtube.com/@LevelUpWorld-e2p" target="_blank" rel="noopener noreferrer">YouTube</a>.
        For partnerships, pilots and research collaboration, write to{" "}
        <a href="mailto:hello@levelupworld.si">hello@levelupworld.si</a>.
      </p>
    </section>
  );
}
