import { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CoursesSection from './components/CoursesSection';
import ScheduleSection from './components/ScheduleSection';
import FacultyStorySection from './components/FacultyStorySection';
import WhyGriceSection from './components/WhyGriceSection';
import CallbackFormSection from './components/CallbackFormSection';
import RequestsDrawer from './components/RequestsDrawer';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import { COURSES, loadSavedRequests, saveRequests } from './data/institute';

export default function App() {
  const [savedRequests, setSavedRequests] = useState(() => loadSavedRequests());
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [preselectedCourse, setPreselectedCourse] = useState(COURSES[0].value);
  const [selectionSignal, setSelectionSignal] = useState(0);

  const scrollToCallbackForm = useCallback((courseValue) => {
    if (courseValue) {
      setPreselectedCourse(courseValue);
    }
    setSelectionSignal((prev) => prev + 1);
    const section = document.getElementById('contact');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSaveRequest = useCallback((payload) => {
    const newEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      ...payload,
      createdAt: new Date().toISOString(),
    };
    setSavedRequests((prev) => {
      const updated = [newEntry, ...prev];
      saveRequests(updated);
      return updated;
    });
    return newEntry;
  }, []);

  const handleDeleteRequest = useCallback((id) => {
    setSavedRequests((prev) => {
      const updated = prev.filter((item) => item.id !== id);
      saveRequests(updated);
      return updated;
    });
  }, []);

  const handleClearAllRequests = useCallback(() => {
    setSavedRequests([]);
    saveRequests([]);
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#0F2A4A]">
      <Navbar onRequestCallback={() => scrollToCallbackForm()} />

      <main>
        <HeroSection
          onRequestCallback={(courseValue) => scrollToCallbackForm(courseValue)}
          onQuickSubmit={handleSaveRequest}
        />
        <CoursesSection onSelectCourse={(courseValue) => scrollToCallbackForm(courseValue)} />
        <FacultyStorySection />
        <ScheduleSection onRequestCallback={() => scrollToCallbackForm()} />
        <WhyGriceSection />
        <CallbackFormSection
          preselectedCourse={preselectedCourse}
          selectionSignal={selectionSignal}
          savedCount={savedRequests.length}
          onSaveRequest={handleSaveRequest}
          onOpenDrawer={() => setDrawerOpen(true)}
        />
      </main>

      <Footer savedCount={savedRequests.length} onOpenDrawer={() => setDrawerOpen(true)} />
      <FloatingWhatsApp />

      <RequestsDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        requests={savedRequests}
        onDelete={handleDeleteRequest}
        onClearAll={handleClearAllRequests}
      />
    </div>
  );
}
