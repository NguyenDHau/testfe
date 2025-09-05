import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./store";
import Header from "./components/Header";
import Hero from "./components/Hero";
import TourCategories from "./components/TourCategories";
import PopularDestinations from "./components/PopularDestinations";
import BestRecommended from "./components/BestRecommended";
import PlanTrip from "./components/PlanTrip";
import Gallery from "./components/Gallery";
import Statistics from "./components/Statistics";
import TourGuide from "./components/TourGuide";
import About from "./components/About";
import BrandLogos from "./components/BrandLogos";
import NewsArticles from "./components/NewsArticles";
import Footer from "./components/Footer";
import MultiStepFormPage from "./pages/MultiStepFormPage";
import MapLocationPage from "./pages/MapLocationPage";

// Home Page Component
const HomePage: React.FC = () => (
  <div className="min-h-screen bg-white">
    <Header />
    <Hero />
    <TourCategories />
    <PopularDestinations />
    <PlanTrip />
    <BestRecommended />
    <Gallery />
    <Statistics />
    <TourGuide />
    <About />
    <BrandLogos />
    <NewsArticles />
    <Footer />
  </div>
);

// Navigation Component
const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div ref={dropdownRef} className="fixed top-4 right-4 z-[9999]">
      {/* Dropdown Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-white rounded-lg shadow-xl border p-3 hover:bg-gray-50 transition-colors flex items-center gap-2"
      >
        <span className="text-sm font-medium text-gray-700">Menu</span>
        <svg
          className={`w-4 h-4 text-gray-700 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-full right-0 mt-2 bg-white rounded-lg shadow-xl border p-2 space-y-1 min-w-[200px]">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="block px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
          >
            🏠 Home (A1)
          </Link>
          <Link
            to="/multi-step-form"
            onClick={() => setIsOpen(false)}
            className="block px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
          >
            📝 Multi-Step Form (A2)
          </Link>
          <Link
            to="/map-location"
            onClick={() => setIsOpen(false)}
            className="block px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
          >
            🗺️ Map & Location (A3)
          </Link>
        </div>
      )}
    </div>
  );
};

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="min-h-screen bg-white">
          <Navigation />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/multi-step-form" element={<MultiStepFormPage />} />
            <Route path="/map-location" element={<MapLocationPage />} />
          </Routes>
        </div>
      </Router>
    </Provider>
  );
}

export default App;
