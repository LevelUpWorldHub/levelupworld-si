import Link from "next/link";

export default function NotFound() {
  return (
    <section>
      <h1>Page not found</h1>
      <p className="lead">That page does not exist.</p>
      <Link className="btn" href="/projects">
        See the work
      </Link>
    </section>
  );
}
