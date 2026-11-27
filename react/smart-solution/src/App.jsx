// ============================================================
// 역할: 앱의 뼈대. 주소(URL)에 따라 어떤 페이지를 보여 줄지 정합니다.
//
//  - Header, Footer 는 모든 페이지에 공통으로 보입니다.
//  - <Routes> 안에서 주소에 맞는 페이지 하나만 가운데에 그려집니다.
//
//   주소            페이지
//   /               Home        (메인)
//   /about          About       (회사소개)
//   /business       Business    (사업분야)
//   /service        Service     (주요서비스)
//   /portfolio      Portfolio   (포트폴리오)
//   /contact        Contact     (고객문의)
//   그 외            NotFound    (없는 주소)
// ============================================================
import { Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import About from './pages/About';
import Business from './pages/Business';
import Service from './pages/Service';
import Portfolio from './pages/Portfolio';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

function App() {
  return (
    <div className="app">
      <ScrollToTop />
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/business" element={<Business />} />
          <Route path="/service" element={<Service />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
