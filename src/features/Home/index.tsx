import { AboutPreview } from "./components/about-preview";
import { ContactCta } from "./components/contact-cta";
import { FeaturedProjects } from "./components/featured-projects";
import { Hero } from "./components/hero";

export default function HomePageBody() {
  return (
    <main>
      <Hero />
      <FeaturedProjects />
      <AboutPreview />
      <ContactCta />
    </main>
  );
}
