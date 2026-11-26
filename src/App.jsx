import { Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Prices from "./pages/Prices";
import Coaches from "./pages/Coaches";
import News from "./pages/News";
import Article from "./pages/Article";
import Play from "./pages/Play";
import Sponsors from "./pages/Sponsors";
import Advertising from "./pages/Advertising";
import Book from "./pages/Book";
import Contact from "./pages/Contact";
import Privacy from "./pages/Privacy";
import Support from "./pages/Support";
import NotFound from "./pages/NotFound";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="za-nas" element={<About />} />
          <Route path="ceni" element={<Prices />} />
          <Route path="treniori" element={<Coaches />} />
          <Route path="novini" element={<News />} />
          <Route path="novini/:slug" element={<Article />} />
          <Route path="igra" element={<Play />} />
          <Route path="sponsori" element={<Sponsors />} />
          <Route path="reklama" element={<Advertising />} />
          <Route path="zapazi" element={<Book />} />
          <Route path="kontakt" element={<Contact />} />
          <Route path="poveritelnost" element={<Privacy />} />
          <Route path="obslujvane" element={<Support />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}
