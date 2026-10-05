import { events, getEventPhase } from "@/lib/data";
import { TacticalHero } from "@/components/tactical/TacticalHero";
import { TacticalFounderSection } from "@/components/tactical/TacticalFounderSection";
import { TacticalEventSection } from "@/components/tactical/TacticalEventSection";
import { TacticalFeaturesSection } from "@/components/tactical/TacticalFeaturesSection";

export const dynamic = "force-dynamic";

export default function Home() {
  // Sort descending by event date so the newest event appears on the left
  const upcomingEvents = events
    .filter((e) => getEventPhase(e).phase !== "completed")
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const completedEvents = events
    .filter((e) => getEventPhase(e).phase === "completed" || e.status === "completed")
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="flex flex-col min-h-screen bg-[#080B10]">
      {/* 1. VALORANT-INSPIRED TACTICAL HERO SECTION */}
      <TacticalHero
        posterUrl="/indonesia-horsebow-competition-2026.png"
      />

      {/* 2. TACTICAL TOURNAMENT AGENDA & COMPLETED ARCHIVES */}
      <TacticalEventSection
        events={upcomingEvents}
        completedEvents={completedEvents}
      />

      {/* 3. SAMBUTAN FOUNDER SECTION (DIBAWAH ARSIP) */}
      <TacticalFounderSection />

      {/* 4. REALTIME TECHNOLOGY & VIDEO MOTION CONTAINER */}
      <TacticalFeaturesSection youtubeVideoId="Q6MNbRgJeCM" />
    </div>
  );
}
