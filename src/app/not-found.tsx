import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Sculpture from "@/components/sculpture";

export const metadata = { title: "Page not found | Sai Deepak", robots: { index: false } };

export default function NotFound() {
  return (
    <main className="frame hero missing">
      <div className="intro">
        <p className="role">Error 404</p>
        <h1>Page not found<span>.</span></h1>
        <div className="actions">
          <Link href="/" className="primary"><ArrowLeft size={18}/> Back home</Link>
        </div>
      </div>
      <Sculpture />
    </main>
  );
}
