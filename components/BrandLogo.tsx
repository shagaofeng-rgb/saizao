import Image from "next/image";
import Link from "next/link";
import mark from "@/public/images/sai-zhao-logo.png";

export function BrandLogo() {
  return (
    <Link className="logo-lockup" href="/" aria-label="Sai Zhao Fragrance home">
      <Image src={mark} alt="" width={58} height={58} unoptimized loading="eager" />
      <span>Sai Zhao<br /><small>FRAGRANCE</small></span>
    </Link>
  );
}
