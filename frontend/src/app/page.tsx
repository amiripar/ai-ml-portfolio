import {
  HomeAboutPreview,
  HomeAiSystemsOverview,
  HomeArchitecture,
  HomeFeaturedSystems,
  HomeFinalCta,
  HomeHero,
  HomeProjectsPreview,
  HomeRagCta,
  HomeTechStack,
} from "@/components/home";

export default function HomePage() {
  return (
    <div className="flex w-full flex-col items-center">
      <HomeHero />
      <HomeAiSystemsOverview />
      <HomeFeaturedSystems />
      <HomeArchitecture />
      <HomeRagCta />
      <HomeTechStack />
      <HomeProjectsPreview />
      <HomeAboutPreview />
      <HomeFinalCta />
    </div>
  );
}
