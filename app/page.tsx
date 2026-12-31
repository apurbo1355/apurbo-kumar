import PipelineBackdrop from "./PipelineBackdrop";
import BackToTop from "./components/BackToTop";
import SiteHeader from "./components/SiteHeader";
import { About, Education } from "./components/sections/About";
import { Committee, International, Leadership } from "./components/sections/Achievements";
import { Contact, Footer } from "./components/sections/Contact";
import { DailyLog } from "./components/sections/DailyLog";
import Hero from "./components/sections/Hero";
import { Courses, Skills } from "./components/sections/Learning";
import { Articles, MediaVideos, Press } from "./components/sections/Media";
import { Publications, ResearchInterests } from "./components/sections/Research";
import { MotionProvider } from "./components/ui";

/**
 * Content lives in app/data/portfolio.ts (shared with /paper).
 * Section order here must match the navigation groups in components/SiteHeader.tsx.
 */
export default function HomePage() {
  return (
    <MotionProvider>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-on-accent">
        Skip to content
      </a>
      <div className="relative isolate min-h-screen overflow-x-clip bg-canvas text-fg">
        <PipelineBackdrop />
        <SiteHeader />
        <main id="main-content" tabIndex={-1} className="outline-none">
          <Hero />
          <About />
          <Education />
          <ResearchInterests />
          <Publications />
          <International />
          <Leadership />
          <Committee />
          <Courses />
          <Skills />
          <MediaVideos />
          <Press />
          <Articles />
          <DailyLog />
          <Contact />
        </main>
        <Footer />
        <BackToTop />
      </div>
    </MotionProvider>
  );
}
