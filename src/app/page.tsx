import { getHeroVideo } from "@/lib/hero-video";
import { getImageManifest } from "@/lib/image-manifest";
import { BackgroundMorph } from "@/components/home/BackgroundMorph";
import { ScrollFX } from "@/components/home/ScrollFX";
import { Edits } from "@/components/home/Edits";
import { EveningEdit } from "@/components/home/EveningEdit";
import { Forecast } from "@/components/home/Forecast";
import { Hero } from "@/components/home/Hero";
import { LatestTrends } from "@/components/home/LatestTrends";
import { Lookbook } from "@/components/home/Lookbook";
import { LookConfigurator } from "@/components/home/LookConfigurator";
import { MarqueeBand } from "@/components/home/MarqueeBand";
import { Moods } from "@/components/home/Moods";
import { Offers } from "@/components/home/Offers";
import { BestSellers, NewArrivals } from "@/components/home/ProductRails";
import { Signatures } from "@/components/home/Signatures";
import { TrendingRows } from "@/components/home/TrendingRows";

export default function HomePage() {
  const video = getHeroVideo(getImageManifest());
  return (
    <>
      <Hero video={video} />
      <MarqueeBand />
      <Moods />
      <Signatures />
      <NewArrivals />
      <BestSellers />
      <EveningEdit />
      <TrendingRows />
      <Forecast />
      <LookConfigurator />
      <Edits />
      <Offers />
      <Lookbook />
      <LatestTrends />
      <BackgroundMorph />
      <ScrollFX />
    </>
  );
}
