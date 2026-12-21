import { Route, Routes, Navigate, useLocation } from "react-router-dom";
import { lazy, Suspense, useEffect } from "react";
import TopBar from "./components/TopBar.jsx";
import Footer from "./components/Footer.jsx";
import HomePage from "./pages/HomePage.jsx";
import ListPage from "./pages/ListPage.jsx";
import LessonPage from "./pages/LessonPage.jsx";

// Loaded only when the student opens #/revise.
const RevisePage = lazy(() => import("./pages/RevisePage.jsx"));

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <>
      <div className="bg" aria-hidden="true">
        <span className="blob b1" />
        <span className="blob b2" />
        <span className="blob b3" />
      </div>
      <a href="#main" className="skip" onClick={(e) => { e.preventDefault(); document.querySelector("main")?.focus(); }}>Skip to content</a>
      <TopBar />
      <Suspense fallback={<main className="page" aria-busy="true"><div className="glass skeleton"><span className="sk w60" /><span className="sk" /></div></main>}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/revise" element={<RevisePage />} />
        <Route path="/:site" element={<ListPage />} />
        <Route path="/q/:id" element={<LessonPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      </Suspense>
      <Footer />
    </>
  );
}
