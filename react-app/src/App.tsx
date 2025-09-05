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
const Navigation: React.FC = () => (
  <div className="fixed top-4 right-4 z-50">
    <div className="bg-white rounded-lg shadow-lg p-4 space-y-2">
      <Link
        to="/"
        className="block px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
      >
        🏠 Home (A1)
      </Link>
      <Link
        to="/multi-step-form"
        className="block px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
      >
        📝 Multi-Step Form (A2)
      </Link>
      <Link
        to="/map-location"
        className="block px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
      >
        🗺️ Map & Location (A3)
      </Link>
    </div>
  </div>
);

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
