import Link from "next/link";
import { Compass, LayoutDashboard } from "lucide-react";
import { EngineStatusPill } from "@/components/engine-status";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label="Pathfinder home">
        <span className="brand-mark"><Compass size={18} /></span>
        <span>pathfinder<span className="brand-period">.</span></span>
      </Link>
      <nav className="header-nav" aria-label="Main navigation">
        <Link href="/dashboard" className="nav-link"><LayoutDashboard size={15} /> Dashboard</Link>
        <EngineStatusPill />
      </nav>
    </header>
  );
}
