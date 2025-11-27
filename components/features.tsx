import { Shield, MapPin, Euro, Zap, Home, Baby, Coffee } from "lucide-react";

export function Features() {
  const features = [
    {
      icon: Shield,
      title: "Bezpečné parkovanie",
      description: "Súkromný dvor s kamerovým systémom 24/7",
      color: "from-cyan-500 to-cyan-600",
    },
    {
      icon: Home,
      title: "Parkovanie pod prístreškom",
      description: "Možnosť parkovania pod prístreškom pre 1 auto",
      color: "from-green-500 to-green-600",
    },
    {
      icon: MapPin,
      title: "30 min. od letiska",
      description: (
        <>
          Transfer na letisko a späť v cene
          <br />
          <span className="text-sm text-slate-500">(Miloslavov/Alžbetin dvor)</span>
        </>
      ),
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: Euro,
      title: "Výhodná cena",
      description: "60 EUR za 7-10 dní vrátane transferu",
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: Zap,
      title: "Pre elektromobily",
      description: "Možnosť nabíjania elektromobilov po dohode",
      color: "from-yellow-500 to-orange-500",
    },
    {
      icon: Baby,
      title: "Autosedačka pre dieťa",
      description: "K dispozícií autosedačka pre dieťa",
      color: "from-pink-500 to-pink-600",
    },
    {
      icon: Coffee,
      title: "Malé občerstvenie",
      description: "Ak vyjde čas pred odchodom na letisko",
      color: "from-amber-500 to-amber-600",
    },
  ];

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Beach background */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1579053759921-6aba2a0f97b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGJlYWNoJTIwc2FuZCUyMG9jZWFufGVufDF8fHx8MTc2NDA3NTI3OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Beach background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-100/60 via-blue-100/50 to-white/70"></div>
      </div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-slate-900 mb-4">
            Prečo si vybrať naše parkovanie?
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Poskytujeme komplexné služby pre bezstarostný odlet
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group relative bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 hover:scale-105 z-10"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}