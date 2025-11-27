import { Phone, MessageCircle, Facebook } from "lucide-react";

export function Contact() {
  return (
    <section id="kontakt" className="py-20 px-4 relative overflow-hidden">
      {/* Beach background */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1579053759921-6aba2a0f97b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGJlYWNoJTIwc2FuZCUyMG9jZWFufGVufDF8fHx8MTc2NDA3NTI3OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Beach background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-100/60 via-blue-100/50 to-white/70"></div>
      </div>
      
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl text-slate-800 mb-4">
            Kontakt
          </h2>
          <p className="text-slate-600 text-lg">
            Máte otázky? Radi vám pomôžeme
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {/* Phone Contact */}
          <a 
            href="tel:0917374592"
            className="bg-white p-10 rounded-3xl shadow-xl text-center hover:shadow-2xl transition-all hover:scale-105 border-2 border-cyan-100"
          >
            <div className="w-20 h-20 bg-gradient-to-br from-cyan-600 to-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg">
              <Phone className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-slate-800 mb-3">Zavolajte nám</h3>
            <p className="text-3xl text-cyan-600">
              0917 374 592
            </p>
          </a>

          {/* WhatsApp */}
          <a 
            href="https://wa.me/421917374592"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white p-10 rounded-3xl shadow-xl text-center hover:shadow-2xl transition-all hover:scale-105 border-2 border-green-100"
          >
            <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg">
              <MessageCircle className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-slate-800 mb-3">WhatsApp</h3>
            <p className="text-3xl text-green-600">
              0917 374 592
            </p>
          </a>

          {/* Facebook */}
          <a 
            href="https://www.facebook.com/profile.php?id=61578362487486"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white p-10 rounded-3xl shadow-xl text-center hover:shadow-2xl transition-all hover:scale-105 border-2 border-blue-100"
          >
            <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-700 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg">
              <Facebook className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-slate-800 mb-3">Facebook</h3>
            <p className="text-xl text-blue-600">
              Sledujte nás
            </p>
          </a>
        </div>

        {/* Info Box */}
        <div className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 rounded-3xl p-10 md:p-12 text-white text-center shadow-2xl">
          <h3 className="text-3xl md:text-4xl mb-6">Cenník</h3>
          <div className="text-5xl md:text-6xl mb-6">60 EUR</div>
          <p className="text-xl md:text-2xl text-cyan-100 mb-2">
            za 7-10 dní parkovania
          </p>
          <p className="text-sm text-cyan-200 mb-8">
            (iné dní dohodou)
          </p>
          <div className="grid md:grid-cols-3 gap-4 text-lg">
            <div className="bg-white/10 backdrop-blur rounded-2xl p-4">
              ✓ Transfer na letisko
            </div>
            <div className="bg-white/10 backdrop-blur rounded-2xl p-4">
              ✓ Transfer späť
            </div>
            <div className="bg-white/10 backdrop-blur rounded-2xl p-4">
              ✓ Kamerový systém
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}