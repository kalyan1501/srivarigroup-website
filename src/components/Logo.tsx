import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";

/** Official Sri Vari Group logo. `light` = white wordmark for dark backgrounds. */
export function Logo({ light, className }: { light?: boolean; className?: string }) {
  return (
    <Link href="/" aria-label="Sri Vari Group home" className={clsx("inline-block shrink-0", className)}>
      {light ? (
        <Image src="/brand/logo-white.png" alt="Sri Vari Group" width={800} height={133} className="h-9 w-auto sm:h-10" priority />
      ) : (
        <Image src="/brand/logo.png" alt="Sri Vari Group" width={1600} height={273} className="h-9 w-auto sm:h-10" priority />
      )}
    </Link>
  );
}
