import { labels, site } from "@/config/portfolio";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer>
      © {new Date().getFullYear()} {site.footerName}
      <a href="#top">{labels.backToTop} <ArrowUp size={16}/></a>
    </footer>
  );
}
