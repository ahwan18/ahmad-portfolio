import { Hero } from "../components/Hero";
import { FeaturedReleases } from "../components/FeaturedReleases";
import { ProjectsShowcase } from "../components/ProjectsShowcase";
import { ProfileSection } from "../components/ProfileSection";
import { siteUrl } from "@/lib/site";

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Ahmad Kurniawan Ibrahim",
  alternateName: ["Ahmad Portfolio", "Ahmad."],
  url: siteUrl,
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <Hero />
      <FeaturedReleases />
      <ProjectsShowcase />
      <ProfileSection />
    </>
  );
}
