import { lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router";
import { AnimatePresence } from "framer-motion";

import Layout from "../layout";
import Overlay from "./Overlay";
import NotFoundPage from "./NotFoundPage";
import ErrorBoundary from "./ErrorBoundary";

import { AppProviders } from "../context";
export { MenuContext, ProjectModalContext, ThemeContext } from "../context";

const HomePage = lazy(() => import("../pages/Home"));
const AboutPage = lazy(() => import("../pages/About"));
const Contact = lazy(() => import("../pages/Contact"));
const PortfolioPage = lazy(() => import("../pages/Portfolio"));
const ProjectsPage = lazy(() => import("../pages/Portfolio/project/ListPage"));

const App = () => {
  const location = useLocation();

  return (
    <ErrorBoundary>
      <AppProviders>
        <div className="app">
          <Overlay />

          <AnimatePresence mode="wait">
            <Routes key={location.pathname} location={location}>
              <Route path="/" element={<Layout />}>
                <Route
                  index
                  element={
                    <Suspense fallback={null}>
                      <HomePage />
                    </Suspense>
                  }
                />
                <Route path="/portfolio">
                  <Route
                    index
                    element={
                      <Suspense fallback={null}>
                        <PortfolioPage />
                      </Suspense>
                    }
                  />
                  <Route
                    path="projects"
                    element={
                      <Suspense fallback={null}>
                        <ProjectsPage />
                      </Suspense>
                    }
                  />
                </Route>
                <Route
                  path="/about"
                  element={
                    <Suspense fallback={null}>
                      <AboutPage />
                    </Suspense>
                  }
                />
                <Route
                  path="/contact"
                  element={
                    <Suspense fallback={null}>
                      <Contact />
                    </Suspense>
                  }
                />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </AnimatePresence>
        </div>
      </AppProviders>
    </ErrorBoundary>
  );
};

export default App;
