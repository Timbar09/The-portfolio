import { Routes, Route, useLocation } from "react-router";
import { AnimatePresence } from "framer-motion";

import { AppProviders } from "../context";
import Layout from "../layout";
import Overlay from "./Overlay";
import HomePage from "../pages/Home";
import AboutPage from "../pages/About";
import Contact from "../pages/Contact";
import NotFoundPage from "./NotFoundPage";
import ErrorBoundary from "./ErrorBoundary";
import PortfolioPage from "../pages/Portfolio";

export { MenuContext, ProjectModalContext, ThemeContext } from "../context";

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
                <Route index element={<HomePage />} />
                <Route path="/portfolio" element={<PortfolioPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<Contact />} />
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
