import React, { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import About from './components/About/About';
import BestOf2026 from './components/BestOf2026/BestOf2026';
import BookingBanner from './components/BookingBanner/BookingBanner';
import Careers from './components/Careers/Careers';
import FAQ from './components/FAQ/FAQ';
import FeaturedBlogs from './components/FeaturedBlogs/FeaturedBlogs';
import FloatingActions from './components/FloatingActions/FloatingActions';
import Footer from './components/Footer/Footer';
import Hero from './components/Hero/Hero';
import InstagramShowcase from './components/InstagramShowcase/InstagramShowcase';
import MonthlyRewind from './components/MonthlyRewind/MonthlyRewind';
import Navbar from './components/Navbar/Navbar';
import PhotographyCarousel from './components/PhotographyCarousel/PhotographyCarousel';
import Statistics from './components/Statistics/Statistics';
import Testimonials from './components/Testimonials/Testimonials';
import TraditionalWeddings from './components/TraditionalWeddings/TraditionalWeddings';
import WeddingIntro from './components/WeddingIntro/WeddingIntro';
import WeddingStories from './components/WeddingStories/WeddingStories';
import WhyChooseUs from './components/WhyChooseUs/WhyChooseUs';
import AboutPage from './pages/About/AboutPage';
import BabyPhotographyPage from './pages/BabyPhotography/BabyPhotographyPage';
import BlogsPage from './pages/Blogs/BlogsPage';
import BookingPage from './pages/Booking/BookingPage';
import CareersPage from './pages/Careers/CareersPage';
import DestinationWeddingPage from './pages/DestinationWeddings/DestinationWeddingPage';
import GalleryPage from './pages/Gallery/GalleryPage';
import LatestShootsPage from './pages/LatestShoots/LatestShootsPage';
import LocationsPage from './pages/Locations/LocationsPage';
import NotFoundPage from './pages/NotFound/NotFoundPage';
import ShopPage from './pages/Shop/ShopPage';
import WeddingCategoryPage from './pages/Weddings/WeddingCategoryPage';

function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <Statistics />
      <WhyChooseUs />
      <WeddingIntro />
      <WeddingStories />
      <Testimonials />
      <InstagramShowcase />
      <FAQ />
      <MonthlyRewind />
      <BestOf2026 />
      <PhotographyCarousel />
      <TraditionalWeddings />
      <FeaturedBlogs />
      <Careers />
      <BookingBanner />
    </main>
  );
}

function ScrollToNavigationTarget() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      if (hash) {
        const target = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (target) {
          target.scrollIntoView();
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return null;
}

function AppLayout() {
  return (
    <>
      <ScrollToNavigationTarget />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/weddings" element={<WeddingCategoryPage />} />
        <Route path="/weddings/:category" element={<WeddingCategoryPage />} />
        <Route path="/baby-photography" element={<BabyPhotographyPage />} />
        <Route path="/baby-photography/:category" element={<BabyPhotographyPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/gallery/:category" element={<GalleryPage />} />
        <Route path="/destination-weddings" element={<DestinationWeddingPage />} />
        <Route path="/destination-weddings/:destination" element={<DestinationWeddingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/latest-shoots" element={<LatestShootsPage />} />
        <Route path="/monthly-rewind" element={<LatestShootsPage section="monthly" />} />
        <Route path="/best-of-2026" element={<LatestShootsPage section="best" />} />
        <Route path="/blogs" element={<BlogsPage />} />
        <Route path="/locations" element={<LocationsPage />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
      <FloatingActions />
    </>
  );
}

export default function App() {
  return <AppLayout />;
}
