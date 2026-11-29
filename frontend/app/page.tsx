import { BenefitsSection } from "@/components/layout/sections/benefits";
import { CommunitySection } from "@/components/layout/sections/community";
import { ContactSection } from "@/components/layout/sections/contact";
import { FAQSection } from "@/components/layout/sections/faq";
import { FooterSection } from "@/components/layout/sections/footer";
import { HeroSection } from "@/components/layout/sections/hero";
import { PricingSection } from "@/components/layout/sections/pricing";
import { ServicesSection } from "@/components/layout/sections/services";
import { SponsorsSection } from "@/components/layout/sections/sponsors";
import { TeamSection } from "@/components/layout/sections/team";
import { TestimonialSection } from "@/components/layout/sections/testimonial";
import { SITE_REPOSITORY_URL } from "@/lib/site";

export const metadata = {
  title: "LumenRaise",
  description: "Decentralized crowdfunding platform built on Stellar (XLM) blockchain",
  openGraph: {
    type: "website",
    url: SITE_REPOSITORY_URL,
    title: "LumenRaise - Decentralized Platform",
    description: "Create and fund innovative projects using Stellar blockchain",
    images: [
      {
        url: "https://res.cloudinary.com/dbzv9xfjp/image/upload/v1723499276/og-images/shadcn-vue.jpg",
        width: 1200,
        height: 630,
        alt: "LumenRaise Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: SITE_REPOSITORY_URL,
    title: "LumenRaise - Decentralized Platform",
    description: "Create and fund innovative projects using Stellar blockchain",
    images: [
      "https://res.cloudinary.com/dbzv9xfjp/image/upload/v1723499276/og-images/shadcn-vue.jpg",
    ],
  },
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <SponsorsSection />
      <BenefitsSection />
      <TeamSection />
      <FooterSection />
    </>
  );
}
