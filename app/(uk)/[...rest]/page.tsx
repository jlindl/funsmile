import { notFound } from "next/navigation";

/** Catches every unknown URL in this market so it gets this market's 404 page and layout. */
export default function CatchAll() {
  notFound();
}
