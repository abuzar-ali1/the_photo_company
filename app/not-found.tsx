import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="missing-page pad">
      <p className="kicker">404</p>
      <h1 className="page-title">Page <em>not found</em></h1>
      <Link className="gold-button" href="/"><ArrowLeft /> Return home</Link>
    </section>
  );
}