import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-36">
      <h1 className="text-5xl sm:text-6xl">This page does not exist</h1>
      <p className="mt-5 max-w-xl text-lg text-slate">
        The link may be old or mistyped. My projects and contact details are on the home page.
      </p>
      <Link href="/" className="btn btn-primary mt-8">Go to the home page</Link>
    </div>
  );
}
