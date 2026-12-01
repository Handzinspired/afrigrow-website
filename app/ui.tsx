import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return <header className="site-header"><div className="nav-wrap">
    <Link href="/" className="brand" aria-label="AFRIGROW home"><Image src="/afrigrow-logo.png" alt="AFRIGROW" width={245} height={70} priority /></Link>
    <nav><Link href="/about">About</Link><Link href="/businesses">For Businesses</Link><Link href="/consultants">For Consultants</Link><Link href="/contact">Contact</Link></nav>
    <Link className="nav-cta" href="/businesses">Get started</Link>
  </div></header>;
}
