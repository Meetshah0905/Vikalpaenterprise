import { Switch, Route, Redirect, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import HomePage from "@/pages/HomePage";
import AboutPage from "@/pages/AboutPage";
import WovenLabelsPage from "@/pages/WovenLabelsPage";
import PrintedLabelsPage from "@/pages/PrintedLabelsPage";
import ContactPage from "@/pages/ContactPage";
import GetInTouchPage from "@/pages/GetInTouchPage";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useEffect } from "react";

// ScrollToTop component that scrolls the window to the top on route change
function ScrollToTop() {
  const [location] = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  
  return null;
}

function Router() {
  return (
    <>
      <ScrollToTop />
    <Switch>
      <Route path="/" component={() => <Redirect to="/home" />} />
      <Route path="/home" component={HomePage} />
      <Route path="/about" component={AboutPage} />
      <Route path="/woven-labels" component={WovenLabelsPage} />
      <Route path="/printed-labels" component={PrintedLabelsPage} />
        <Route path="/printing-labels" component={() => <Redirect to="/printed-labels" />} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/get-in-touch" component={GetInTouchPage} />
      <Route component={NotFound} />
    </Switch>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Router />
        </main>
        <Footer />
      </div>
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;
