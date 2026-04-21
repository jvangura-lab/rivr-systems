/*
 * RIVR Systems — App Router v4
 * Performance: All pages are lazy-loaded for code splitting.
 * Routes: /work removed, /prototypes → /our-work
 * Motion: Smooth fade-in transition on every route change
 */

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Layout from "./components/Layout";
import { lazy, Suspense, useEffect, useState, useRef } from "react";

// Lazy-load all pages for automatic code splitting
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const OurWork = lazy(() => import("./pages/Prototypes"));
const Pricing = lazy(() => import("./pages/Pricing"));
const Contact = lazy(() => import("./pages/Contact"));
const Process = lazy(() => import("./pages/Process"));
const Chatbot = lazy(() => import("./pages/Chatbot"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const CookiePolicy = lazy(() => import("./pages/CookiePolicy"));
const HeroParallaxPreview = lazy(() =>
  import("./components/ui/hero-parallax-demo").then((m) => ({
    default: m.HeroParallaxDemo,
  }))
);
const NotFound = lazy(() => import("./pages/NotFound"));

// Minimal page loader
function PageLoader() {
  return (
    <div style={{ minHeight: "100vh", background: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: "32px", height: "32px", border: "2px solid rgba(79,70,229,0.15)", borderTop: "2px solid #4F46E5", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

// Page transition wrapper — fades in on mount/route change
function PageTransition({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [visible, setVisible] = useState(false);
  const [displayLocation, setDisplayLocation] = useState(location);
  const prevLocation = useRef(location);

  useEffect(() => {
    if (location !== prevLocation.current) {
      // Start exit
      setVisible(false);
      window.scrollTo({ top: 0, behavior: "instant" });
      const timer = setTimeout(() => {
        setDisplayLocation(location);
        prevLocation.current = location;
        // Small delay then fade in
        setTimeout(() => setVisible(true), 30);
      }, 180);
      return () => clearTimeout(timer);
    }
  }, [location]);

  // Initial mount
  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 60);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(8px)",
        transition: "opacity 0.35s cubic-bezier(0.25,0.46,0.45,0.94), transform 0.35s cubic-bezier(0.25,0.46,0.45,0.94)",
        willChange: "opacity, transform",
      }}
    >
      {children}
    </div>
  );
}
function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <PageTransition>
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/about" component={About} />
            <Route path="/services" component={Services} />
            <Route path="/our-work" component={OurWork} />
            {/* Legacy redirect for old /prototypes links */}
            <Route path="/prototypes" component={OurWork} />
            <Route path="/pricing" component={Pricing} />
            <Route path="/contact" component={Contact} />
            <Route path="/process" component={Process} />
            <Route path="/chatbot" component={Chatbot} />
            <Route path="/privacy-policy" component={PrivacyPolicy} />
            <Route path="/cookie-policy" component={CookiePolicy} />
            <Route path="/hero-parallax" component={HeroParallaxPreview} />
            <Route path="/404" component={NotFound} />
            <Route component={NotFound} />
          </Switch>
        </PageTransition>
      </Suspense>
    </Layout>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
