import { profile, labels } from "@/config/portfolio";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Sculpture from "@/components/sculpture";

export const metadata = { title: labels.missing + " | " + profile.name, robots: { index: false } };

export default function NotFound() {
  return (
    <main className="frame hero missing">
      <div className="intro">
        <p className="role">{labels.error}</p>
        <h1>{labels.missing}<span>.</span></h1>
        <div className="actions">
          <Link href="/" className="primary"><ArrowLeft size={18}/> {labels.backHome}</Link>
        </div>
      </div>
      <Sculpture />
    </main>
  );
}
