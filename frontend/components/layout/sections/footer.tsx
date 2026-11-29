import { HeartHandshake } from "lucide-react";
import Link from "next/link";

import { SITE_REPOSITORY_URL } from "@/lib/site";

const LINK_CLASS_NAME = "opacity-60 hover:opacity-100";

const EXTERNAL_LINKS = [
  { label: "GitHub", href: SITE_REPOSITORY_URL },
  { label: "Stellar Docs", href: "https://developers.stellar.org" },
];

const INTERNAL_LINKS = [
  { label: "Home", href: "/" },
  { label: "Dashboard", href: "/dashboard" },
];

export const FooterSection = () => {
  return (
    <footer id="footer" className="container py-24 sm:py-32">
      <div className="p-10 bg-card border border-secondary rounded-2xl">
        <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-6 gap-x-12 gap-y-8">
          <div className="col-span-full xl:col-span-2">
            <Link href="/" className="flex font-bold items-center">
              <HeartHandshake className="w-9 h-9 mr-2 bg-gradient-to-tr from-primary via-primary/70 to-primary rounded-lg border border-secondary" />

              <h3 className="text-2xl">LumenRaise</h3>
            </Link>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-bold text-lg">Product</h3>
            {INTERNAL_LINKS.map(({ label, href }) => (
              <div key={href}>
                <Link href={href} className={LINK_CLASS_NAME}>
                  {label}
                </Link>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-bold text-lg">Resources</h3>
            {EXTERNAL_LINKS.map(({ label, href }) => (
              <div key={href}>
                <Link
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={LINK_CLASS_NAME}
                >
                  {label}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
