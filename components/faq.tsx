import { useState } from "react";
import { ChevronDown } from "lucide-react";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Ako funguje rezervácia?",
      answer: "Vyplníte rezervačný formulár na našej stránke, my vás kontaktujeme telefonicky alebo emailom a dohodneme presné detaily. Rezerváciu potvrdíme a pošleme vám všetky potrebné informácie.",
    },
    {
      question: "Kde presne sa nachádza parking?",
      answer: "Presná adresa vám bude doručená po registrácií.",
    },
    {
      question: "Kedy a ako prebieha odovzdanie auta?",
      answer: "Auto nám odovzdáte v dohodnutý čas priamo na našej adrese. Následne vás odvezieme na letisko Bratislava. Pri príchode späť nás kontaktujete a my vás vyzdvihneme na letisku a odvezieme k vášmu autu.",
    },
    {
      question: "Je parkovanie naozaj bezpečné?",
      answer: "Áno, parkovanie je v súkromnom dvore rodinného domu s kamerovým systémom 24/7.",
    },
    {
      question: "Koľko stojí parkovanie pod prístreškom?",
      answer: "Parkovanie pod prístreškom je dostupné pre 1 auto. Cena je rovnaká - 60 EUR za 7-10 dní. Pri rezervácii uveďte, že máte záujem o parkovanie pod prístreškom.",
    },
    {
      question: "Môžem si nabiť elektromobil?",
      answer: "Áno, nabíjanie elektromobilov je možné po predchádzajúcej dohode. Pri rezervácii uveďte, že máte elektromobil a dohodneme podmienky nabíjania.",
    },
    {
      question: "Máte k dispozícii autosedačku pre malé dieťa?",
      answer: "Áno, máme k dispozícii autosedačku pre malé deti. Pri rezervácii jednoducho označte túto možnosť vo formulári alebo nás informujte telefonicky. Autosedačku vám pripravíme do auta pri odvoze na letisko.",
    },
    {
      question: "Čo ak sa môj let posunie alebo zruší?",
      answer: "V prípade zmeny termínu nás prosím čo najskôr kontaktujte telefonicky alebo cez WhatsApp. Pokúsime sa prispôsobiť novému termínu. Pri zrušení letu do 24 hodín pred dohodnutým termínom je možné rezerváciu bezplatne stornovať.",
    },
    {
      question: "Koľko osôb môže ísť v transfere na letisko?",
      answer: "V transfere na letisko môžu ísť maximálne 4 osoby. Ak je vás viac, prosím kontaktujte nás vopred.",
    },
    {
      question: "Ako vás mám kontaktovať pri príchode späť?",
      answer: "Pri príchode späť nás kontaktujte na čísle 0917 374 592 alebo cez WhatsApp. Najlepšie je zavolať keď vyberiete batožinu, my prídem po vás na letisko.",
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
      
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-slate-900 mb-4">
            Často kladené otázky
          </h2>
          <p className="text-xl text-slate-600">
            Všetko, čo potrebujete vedieť
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden border border-slate-100"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
              >
                <span className="text-lg text-slate-900 pr-8">{faq.question}</span>
                <ChevronDown 
                  className={`w-6 h-6 text-cyan-600 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-96" : "max-h-0"
                }`}
              >
                <div className="px-8 pb-6 text-slate-600 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-slate-600 mb-4">Máte ďalšie otázky?</p>
          <a 
            href="tel:0917374592"
            className="inline-flex items-center gap-2 px-8 py-4 bg-cyan-600 text-white rounded-full hover:bg-cyan-700 transition-colors shadow-lg"
          >
            Zavolajte nám: 0917 374 592
          </a>
        </div>
      </div>
    </section>
  );
}