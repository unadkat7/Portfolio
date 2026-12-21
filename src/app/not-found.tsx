import Link from "next/link";
export default function NotFound() {
  return (
    <main className="shell not-found" id="main">
      <p className="eyebrow">Page not found</p>
      <h1>404. Lost in space.</h1>
      <p>This page could not be found. Let’s get you back to the projects.</p>
      <Link className="button-primary" href="/">
        Return home
      </Link>
    </main>
  );
}
