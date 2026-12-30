import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer>
      © {new Date().getFullYear()} Sai Deepak
      <a href="#top">Back to top <ArrowUp size={16}/></a>
    </footer>
  );
}
