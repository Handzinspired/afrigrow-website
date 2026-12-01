import Image from "next/image";
import Link from "next/link";
export default function Footer() {
 return <footer className="footer"><div className="footer-inner">
  <div><Image src="/afrigrow-logo-white.png" alt="AFRIGROW" width={220} height={105} className="footer-logo"/><p>Turning business challenges into growth opportunities.</p></div>
  <div className="footer-links"><Link href="/about">About</Link><Link href="/businesses">For Businesses</Link><Link href="/consultants">For Consultants</Link><Link href="/contact">Contact</Link></div>
  <small>© {new Date().getFullYear()} AFRIGROW. All rights reserved.</small>
 </div></footer>;
}
