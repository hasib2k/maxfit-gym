import { Loader, Nav, SmoothScroll } from "./Chrome";
import { GalleryProvider } from "./Gallery";
import { Hero } from "./Hero";
import { About, Bait, Cards, Columns, Cool, Faq, Floor, Footer, Marquee1, Marquee2, Plans, Programs, Results, Statement } from "./Sections";

/* The whole one-page site. Stacked panels slide over each other as you scroll. */
export function Site() {
  return (
    <div className="relative">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-black">
        Skip to content
      </a>
      <SmoothScroll />
      <Loader />
      <GalleryProvider>
        <Nav />
        <main id="main">
          <Hero />
          <Cards />
          <Marquee1 />
          <About />
          <Programs />
          <Cool />
          <Plans />
          <Marquee2 />
          <Floor />
          <Bait />
          <Statement />
          <Columns />
          <Results />
          <Faq />
        </main>
        <Footer />
      </GalleryProvider>
    </div>
  );
}
