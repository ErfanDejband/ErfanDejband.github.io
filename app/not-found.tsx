import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Signal lost",
  description: "This page is missing. The profile is the way back.",
  path: "/",
  noindex: true,
});

export default function NotFound() {
  return (
    <article className="stack">
      <h1>SIGNAL LOST</h1>
      <p className="measure">This page is missing. The profile is the way back.</p>
      <p>
        <Link href="/">Return to profile</Link>
      </p>
    </article>
  );
}
