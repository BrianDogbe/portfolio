import Link from "next/link";

export default function NotFound() {
  return (
    <section className="not-found">
      <span className="bar" aria-hidden="true" />
      <h1>This page doesn&apos;t exist</h1>
      <p>The link may be old or mistyped.</p>
      <p>
        <Link className="btn btn-dark" href="/">
          Go to the home page
        </Link>
      </p>
    </section>
  );
}
