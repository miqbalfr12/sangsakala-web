import { getEventPhase } from "@/lib/data";
import { getPublicEvents } from "@/lib/apiEvents";
import { TacticalHero } from "@/components/tactical/TacticalHero";
import { TacticalFounderSection } from "@/components/tactical/TacticalFounderSection";
import { TacticalEventSection } from "@/components/tactical/TacticalEventSection";
import { TacticalFeaturesSection } from "@/components/tactical/TacticalFeaturesSection";

export const revalidate = 3600; // ISR 1 Jam

export default async function Home() {
  const events = await getPublicEvents();

  // Sort descending by event date so the newest event appears on the left
  const upcomingEvents = events
    .filter((e) => getEventPhase(e).phase !== "completed")
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const completedEvents = events
    .filter((e) => getEventPhase(e).phase === "completed" || e.status === "completed")
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="flex flex-col min-h-screen bg-[#F8FAFC] dark:bg-[#080B10] text-[#0F172A] dark:text-[#ECE8E1] transition-colors duration-200">
      {/* 1. VALORANT-INSPIRED TACTICAL HERO SECTION */}
      <TacticalHero
        posterUrl="/images/indonesia-horsebow-competition-2026.png"
      />

      {/* 2. TACTICAL TOURNAMENT AGENDA & COMPLETED ARCHIVES (02_OFFICIAL_COMPETITIONS) */}
      <TacticalEventSection
        events={upcomingEvents}
        completedEvents={completedEvents}
      />

      {/* 3. SAMBUTAN FOUNDER SECTION (DIBAWAH ARSIP) */}
      <TacticalFounderSection />

      {/* 4. REALTIME TECHNOLOGY & VIDEO MOTION CONTAINER (01_TECHNOLOGY_ARCHITECTURE) */}
      <TacticalFeaturesSection youtubeVideoId="Q6MNbRgJeCM" />
    </div>
  );
}
