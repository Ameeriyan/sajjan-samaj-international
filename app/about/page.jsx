import Navbar from "@/components/Navbar";
import AboutHero from "@/components/about/AboutHero";
import AboutStats from "@/components/about/AboutStats";
import VisionMission from "@/components/about/VisionMission";
import JourneyTimeline from "@/components/about/JourneyTimeline";
import CoreValues from "@/components/about/CoreValues";
import GlobalPresence from "@/components/about/GlobalPresence";
import JoinMissionCTA from "@/components/about/JoinMissionCTA";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <AboutHero />
      <AboutStats />
      <VisionMission />
      <JourneyTimeline />
      <CoreValues />
      <GlobalPresence />
      <JoinMissionCTA />
      <Footer />
    </>
  );
}
