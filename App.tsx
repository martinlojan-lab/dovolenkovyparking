import { Navbar } from "./components/navbar";
import { Hero } from "./components/hero";
import { Features } from "./components/features";
import { FAQ } from "./components/faq";
import { RegistrationForm } from "./components/registration-form";
import { Contact } from "./components/contact";
import { AdminPanel } from "./components/admin-panel";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div id="home">
        <Hero />
      </div>
      <div id="vyhody">
        <Features />
      </div>
      <div id="registracia">
        <RegistrationForm />
      </div>
      <div id="kontakt">
        <Contact />
      </div>
      <div id="faq">
        <FAQ />
      </div>
      
      {/* Footer */}
      <footer className="bg-slate-900 text-white py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-slate-400">© 2025 Dovolenkový parking</p>
        </div>
      </footer>

      {/* Admin Panel - floating button */}
      <AdminPanel />
    </div>
  );
}