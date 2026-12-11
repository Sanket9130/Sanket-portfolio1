import { fetchGitHubData } from "@/lib/github";
import { PROFILE } from "@/content/profile";
import { Hero } from "@/components/sections/Hero";
import { Identity } from "@/components/sections/Identity";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { AndroidShowcase } from "@/components/sections/AndroidShowcase";
import { Arsenal } from "@/components/sections/Arsenal";
import { GitHubActivity } from "@/components/sections/GitHubActivity";
import { Journey } from "@/components/sections/Journey";
import { Contact } from "@/components/sections/Contact";
import { BootSequence } from "@/components/session/BootSequence";
import { ScrollChoreography } from "@/components/motion/ScrollChoreography";

export default async function HomePage() {
  const githubData = await fetchGitHubData(PROFILE.github.username);
  const observedLanguages = githubData.topLanguages.map((l) => l.name);

  return (
    <>
      <BootSequence />
      <ScrollChoreography />

      {/* 01 · CINEMATIC INTRO & HERO */}
      <Hero />

      {/* 02 · DEVELOPER IDENTITY */}
      <Identity />

      {/* 03 · ABOUT ME (Bone Surface Inversion) */}
      <About />

      {/* 04 · SELECTED PROJECTS (5 Approved Projects) */}
      <Projects />

      {/* 05 · ANDROID APPLICATIONS */}
      <AndroidShowcase />

      {/* 06 · TECHNICAL ARSENAL */}
      <Arsenal githubLanguages={observedLanguages} />

      {/* 07 · GITHUB ACTIVITY (Live API Only) */}
      <GitHubActivity data={githubData} />

      {/* 08 · EDUCATION & JOURNEY */}
      <Journey />

      {/* 09 · CONTACT & FOOTER */}
      <Contact />
    </>
  );
}
