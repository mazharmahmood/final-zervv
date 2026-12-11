import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Lenis from "lenis";
import { NavContext, parseHash, type Route } from "@/lib/router";
import { gsap, initAnimations, prefersReducedMotion, ScrollTrigger } from "@/lib/anim";
import { getLenis, scrollToId, scrollToTop, setLenis } from "@/lib/scroll";
import { categoryByPageSlug, industryBySlug, platformBySlug, projectBySlug, serviceBySlug } from "@/data/site";
import { socialMediaCaseBySlug } from "@/data/SocialMediaportfolio";
import { Navbar } from "@/components/Navbar";
import { Footer, ReviewRibbon } from "@/components/Footer";
import { Preloader } from "@/components/Preloader";
import { PageTransition, type TransitionHandle } from "@/components/PageTransition";
import { Cursor } from "@/components/Cursor";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Services from "@/pages/Services";
import ServiceDetail from "@/pages/ServiceDetail";
import LandingFunnels from "@/pages/LandingFunnels";
import ServiceCategory from "@/pages/ServiceCategory";
import PaidMedia from "@/pages/PaidMedia";
import SeoGeo from "@/pages/SeoGeo";
import PlatformDetail from "@/pages/PlatformDetail";
import SocialMediaCaseStudyPage from "@/pages/SocialMediaCaseStudy";
import Industries from "@/pages/Industries";
import IndustryDetail from "@/pages/IndustryDetail";
import Work from "@/pages/Work";
import ProjectDetail from "@/pages/ProjectDetail";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/NotFound";
import Skills from "@/pages/Skills";
import { BlogPage, CareersPage } from "@/pages/CompanyPlaceholder";

function renderPage(route: Route): ReactNode {
  const [a, b, c] = route.segments;
  switch (a) {
    case undefined:
      return <Home />;
    case "about":
      return <About />;
    case "blog":
      return <BlogPage />;
    case "careers":
      return <CareersPage />;
    case "paid-media":
      return <PaidMedia />;
    case "services": {
      if (!b) return <Services />;
      if (b === "paid-media" && !c) return <PaidMedia />;
      if (b === "seo-geo" && !c) return <SeoGeo />;
      const category = !c ? categoryByPageSlug(b) : undefined;
      if (category) return <ServiceCategory category={category} />;
      if (c) {
        if (b !== "social-media-management") return <NotFound />;
        const project = socialMediaCaseBySlug(c);
        return project ? <SocialMediaCaseStudyPage project={project} /> : <NotFound />;
      }
      const s = serviceBySlug(b);
      if (!s) return <NotFound />;
      if (s.slug === "landing-pages-sales-funnels") return <LandingFunnels />;
      return <ServiceDetail service={s} />;
    }
    case "industries": {
      if (!b) return <Industries />;
      const i = industryBySlug(b);
      return i ? <IndustryDetail industry={i} /> : <NotFound />;
    }
    case "platforms": {
      if (!b) return <NotFound />;
      const platform = platformBySlug(b);
      return platform ? <PlatformDetail platform={platform} /> : <NotFound />;
    }
    case "work": {
      if (!b) return <Work />;
      const p = projectBySlug(b);
      return p ? <ProjectDetail project={p} /> : <NotFound />;
    }
    case "contact":
      return <Contact />;
    case "skills":
      return <Skills />;
    default:
      return <NotFound />;
  }
}

function fontThemeFor(path: string) {
  if (path === "/") return "home";
  if (path === "/about" || path === "/contact") return "company";
  if (path === "/services" || path.startsWith("/services/") || path === "/paid-media") return "services";
  if (path === "/industries" || path.startsWith("/industries/")) return "industries";
  if (path === "/work" || path.startsWith("/work/")) return "portfolio";
  return "platforms";
}

/** Mounts a page and wires its GSAP animations once the preloader has finished. */
function PageShell({ ready, children }: { ready: boolean; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!ready || !ref.current) return;
    return initAnimations(ref.current);
  }, [ready]);
  return <div ref={ref}>{children}</div>;
}

export default function App() {
  const [route, setRoute] = useState<Route>(() => parseHash());
  const [ready, setReady] = useState(false);
  const routeRef = useRef(route);
  routeRef.current = route;
  const transition = useRef<TransitionHandle>(null);
  const busy = useRef(false);
  const pending = useRef(false);

  // Smooth scrolling (Lenis) synced with GSAP ScrollTrigger
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  // Hold scrolling while the preloader plays
  useEffect(() => {
    const l = getLenis();
    if (!l) return;
    if (ready) l.start();
    else l.stop();
  }, [ready]);

  // Browser back / forward
  useEffect(() => {
    const onPop = () => setRoute(parseHash());
    window.addEventListener("popstate", onPop);
    window.addEventListener("hashchange", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("hashchange", onPop);
    };
  }, []);

  const navigate = useCallback((to: string) => {
    const target = parseHash("#" + to);
    const cur = routeRef.current;
    const section = target.query.get("s");

    if (target.path === cur.path) {
      history.pushState(null, "", "#" + to);
      setRoute(target);
      if (section) scrollToId(section);
      else {
        const l = getLenis();
        if (l) l.scrollTo(0, { duration: 1.2 });
        else window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }
    if (busy.current) return;
    busy.current = true;
    const go = () => {
      history.pushState(null, "", "#" + to);
      scrollToTop();
      pending.current = true;
      setRoute(target);
    };
    if (transition.current) transition.current.cover().then(go);
    else go();
  }, []);

  // After a route has rendered: reset scroll / reveal / jump to section
  useEffect(() => {
    if (!pending.current) scrollToTop();
    const section = route.query.get("s");
    const finish = () => {
      if (section) requestAnimationFrame(() => setTimeout(() => scrollToId(section, true), 60));
    };
    if (pending.current) {
      pending.current = false;
      finish();
      setTimeout(() => {
        ScrollTrigger.refresh();
        transition.current?.reveal().then(() => {
          busy.current = false;
        });
      }, 30);
    } else if (ready) {
      finish();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [route.path]);

  // Initial deep-link to a section once the preloader is done
  useEffect(() => {
    if (!ready) return;
    const section = routeRef.current.query.get("s");
    if (section) setTimeout(() => scrollToId(section, true), 200);
  }, [ready]);

  const ctx = useMemo(() => ({ route, navigate }), [route, navigate]);

  return (
    <NavContext.Provider value={ctx}>
      <div data-font-theme={fontThemeFor(route.path)}>
        <a href="#main" onClick={(e) => { e.preventDefault(); document.getElementById("main")?.focus(); }} className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[400] focus:rounded-full focus:bg-volt focus:px-5 focus:py-3 focus:text-ink">
          Skip to content
        </a>
        {!ready && <Preloader onDone={() => setReady(true)} />}
        <PageTransition ref={transition} />
        <Cursor />
        <Navbar />
        <main id="main" tabIndex={-1} className="outline-none">
          <PageShell key={route.path} ready={ready}>
            {renderPage(route)}
          </PageShell>
        </main>
        <ReviewRibbon />
        <Footer />
      </div>
    </NavContext.Provider>
  );
}