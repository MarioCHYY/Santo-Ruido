import { MotionConfig } from "framer-motion";
import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { BagProvider } from "@/state/bag";
import { SavedProvider } from "@/state/saved";
import Cursor from "@/components/Cursor";
import Bag, { Notice } from "@/components/Bag";
import { Menu, StickyBar } from "@/components/Nav";
import { Routing } from "@/components/Routing";
import Contact from "@/sections/Contact";
import Home from "@/pages/Home";

const Catalog = lazy(() => import("@/pages/Catalog"));
const ProductPage = lazy(() => import("@/pages/ProductPage"));
const NotFound = lazy(() => import("@/pages/NotFound"));
const Magazine = lazy(() => import("@/pages/Magazine"));
const Brand = lazy(() => import("@/pages/Brand"));

function Shell() {
  const [menu, setMenu] = useState(false);
  const toggle = useCallback(() => setMenu((m) => !m), []);
  const close = useCallback(() => setMenu(false), []);
  const { pathname } = useLocation();
  const home = pathname === "/";
  useEffect(close, [pathname, close]);
  return (
    <>
      <Routing />
      <StickyBar onMenu={toggle} menuOpen={menu} always={!home} />
      <Menu open={menu} onClose={close} />
      <main>
        <Suspense fallback={<div className="min-h-[100svh] bg-bone" />}>
          <Routes>
            <Route path="/" element={<Home onMenu={toggle} menuOpen={menu} />} />
            <Route path="/catalogo" element={<Catalog />} />
            <Route path="/catalogo/vigilia" element={<Magazine />} />
            <Route path="/producto/:id" element={<ProductPage />} />
            <Route path="/marca" element={<Brand />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Contact />
      <Bag />
      <Notice />
      <Cursor />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <SavedProvider>
          <BagProvider>
            <Shell />
          </BagProvider>
        </SavedProvider>
      </MotionConfig>
    </BrowserRouter>
  );
}
