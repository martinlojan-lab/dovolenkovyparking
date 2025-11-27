import { useState, useEffect } from "react";
import { Send, User, Car, Users, MapPin, Calendar, Clock, Phone, FileText, Baby } from "lucide-react";
import { AvailabilityCalendar } from "./availability-calendar";

interface Reservation {
  id: string;
  name: string;
  car: string;
  phone: string;
  passengers: string;
  destination: string;
  startDate: string;
  endDate: string;
  startTime: string;
  endTime: string;
  notes: string;
  carSeat: string;
  createdAt: string;
}

const TOTAL_SPOTS = 3;

export function RegistrationForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    car: "",
    passengers: "1",
    destination: "",
    arrivalDate: "",
    arrivalTime: "",
    departureDate: "",
    departureTime: "",
    notes: "",
    carSeat: "NIE",
  });

  const [reservations, setReservations] = useState<Reservation[]>([]);

  const loadReservations = () => {
    const stored = localStorage.getItem('parkingReservations');
    if (stored) {
      setReservations(JSON.parse(stored));
    }
  };

  useEffect(() => {
    loadReservations();
    
    // Počúvaj na zmeny rezervácií
    const handleUpdate = () => loadReservations();
    window.addEventListener('reservationsUpdated', handleUpdate);
    
    return () => window.removeEventListener('reservationsUpdated', handleUpdate);
  }, []);

  // Vypočítaj obsadenosť pre vybrané dátumy
  const getAvailableSpots = () => {
    if (!formData.arrivalDate || !formData.departureDate) return TOTAL_SPOTS;
    
    const checkStart = formData.arrivalDate;
    const checkEnd = formData.departureDate;
    
    let maxOverlap = 0;
    
    // Pre každý deň v rozsahu, zisti koľko rezervácií sa prekrýva
    const start = new Date(checkStart);
    const end = new Date(checkEnd);
    
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      const dateStr = d.toISOString().split('T')[0];
      const overlapping = reservations.filter(res => 
        dateStr >= res.startDate && dateStr <= res.endDate
      ).length;
      maxOverlap = Math.max(maxOverlap, overlapping);
    }
    
    return TOTAL_SPOTS - maxOverlap;
  };

  const availableSpots = getAvailableSpots();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (availableSpots <= 0) {
      alert("Ľutujeme, pre vybrané dátumy nemáme voľné miesta. Skúste iný termín alebo nás kontaktujte telefonicky.");
      return;
    }
    
    // Vytvor novú rezerváciu
    const newReservation: Reservation = {
      id: Date.now().toString(),
      name: formData.name,
      car: formData.car,
      phone: formData.phone,
      passengers: formData.passengers,
      destination: formData.destination,
      startDate: formData.arrivalDate,
      endDate: formData.departureDate,
      startTime: formData.arrivalTime,
      endTime: formData.departureTime,
      notes: formData.notes,
      carSeat: formData.carSeat,
      createdAt: new Date().toISOString(),
    };
    
    // Ulož do localStorage
    const updated = [...reservations, newReservation];
    localStorage.setItem('parkingReservations', JSON.stringify(updated));
    setReservations(updated);
    
    // Trigger event pre aktualizáciu kalendára
    window.dispatchEvent(new Event('reservationsUpdated'));
    
    alert("Rezervácia bola odoslaná! Čoskoro vás budeme kontaktovať na potvrdenie.");
    
    // Reset form
    setFormData({
      name: "",
      phone: "",
      car: "",
      passengers: "1",
      destination: "",
      arrivalDate: "",
      arrivalTime: "",
      departureDate: "",
      departureTime: "",
      notes: "",
      carSeat: "NIE",
    });
  };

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
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl text-slate-900 mb-4">
            Rezervácia
          </h2>
          <p className="text-xl text-slate-600">
            Vyplňte jednoduchý formulár a my sa vám ozveme
          </p>
        </div>

        {/* Kalendár obsadenosti */}
        <div className="mb-12">
          <h3 className="text-2xl text-slate-900 mb-6 text-center">Obsadenosť parkovacích miest</h3>
          <AvailabilityCalendar />
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Availability Indicator */}
          <div className={`mb-8 p-6 rounded-2xl border-2 ${
            availableSpots > 0 
              ? 'bg-green-50 border-green-300' 
              : 'bg-red-50 border-red-300'
          }`}>
            <div className="flex items-center gap-4">
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${
                availableSpots > 0 
                  ? 'bg-green-600' 
                  : 'bg-red-600'
              }`}>
                <Car className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <h3 className={`text-2xl mb-1 ${
                  availableSpots > 0 
                    ? 'text-green-900' 
                    : 'text-red-900'
                }`}>
                  {availableSpots > 0 
                    ? `Voľné miesta: ${availableSpots} / ${TOTAL_SPOTS}` 
                    : 'Momentálne obsadené'}
                </h3>
                <p className={availableSpots > 0 ? 'text-green-700' : 'text-red-700'}>
                  {availableSpots > 0 
                    ? availableSpots === 1 
                      ? 'Posledné voľné miesto! Rezervujte si čo najskôr.' 
                      : 'Máme voľné parkovacie miesta pre vaše auto.'
                    : 'Kontaktujte nás pre ďalšie možnosti alebo iný termín.'}
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 space-y-6 border-2 border-cyan-100">
            {/* Name */}
            <div>
              <label className="flex items-center gap-2 text-slate-700 mb-3">
                <User className="w-5 h-5 text-cyan-600" />
                <span>Meno a priezvisko</span>
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-5 py-4 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-cyan-500 transition-colors text-lg"
                placeholder="Ján Novák"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="flex items-center gap-2 text-slate-700 mb-3">
                <Phone className="w-5 h-5 text-cyan-600" />
                <span>Telefonický kontakt</span>
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-5 py-4 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-cyan-500 transition-colors text-lg"
                placeholder="+421 XXX XXX XXX"
              />
            </div>

            {/* Car */}
            <div>
              <label className="flex items-center gap-2 text-slate-700 mb-3">
                <Car className="w-5 h-5 text-cyan-600" />
                <span>O aké auto ide</span>
              </label>
              <input
                type="text"
                required
                value={formData.car}
                onChange={(e) => setFormData({ ...formData, car: e.target.value })}
                className="w-full px-5 py-4 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-cyan-500 transition-colors text-lg"
                placeholder="Škoda Octavia / BA123AB"
              />
            </div>

            {/* Number of Passengers */}
            <div>
              <label className="flex items-center gap-2 text-slate-700 mb-3">
                <Users className="w-5 h-5 text-cyan-600" />
                <span>Počet osôb v aute</span>
              </label>
              <select
                required
                value={formData.passengers}
                onChange={(e) => setFormData({ ...formData, passengers: e.target.value })}
                className="w-full px-5 py-4 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-cyan-500 transition-colors text-lg"
              >
                <option value="1">1 osoba</option>
                <option value="2">2 osoby</option>
                <option value="3">3 osoby</option>
                <option value="4">4 osoby</option>
              </select>
            </div>

            {/* Car Seat */}
            <div>
              <label className="flex items-center gap-2 text-slate-700 mb-3">
                <Baby className="w-5 h-5 text-cyan-600" />
                <span>Potrebujete aj autosedačku pre malé dieťa?</span>
              </label>
              <select
                required
                value={formData.carSeat}
                onChange={(e) => setFormData({ ...formData, carSeat: e.target.value })}
                className="w-full px-5 py-4 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-cyan-500 transition-colors text-lg"
              >
                <option value="NIE">NIE</option>
                <option value="ÁNO">ÁNO</option>
              </select>
            </div>

            {/* Destination */}
            <div>
              <label className="flex items-center gap-2 text-slate-700 mb-3">
                <MapPin className="w-5 h-5 text-cyan-600" />
                <span>Kam letíte <span className="text-slate-500 text-sm">(info len aby sme si pozreli prílety lietadiel)</span></span>
              </label>
              <input
                type="text"
                required
                value={formData.destination}
                onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                className="w-full px-5 py-4 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-cyan-500 transition-colors text-lg"
                placeholder="Tenerife, Španielsko"
              />
            </div>

            {/* Arrival Date & Time */}
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6 border-2 border-cyan-100">
              <h3 className="text-slate-800 mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-cyan-600" />
                Príchod (kedy nám odovzdáte auto)
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 mb-2">Dátum</label>
                  <input
                    type="date"
                    required
                    value={formData.arrivalDate}
                    onChange={(e) => setFormData({ ...formData, arrivalDate: e.target.value })}
                    className="w-full px-5 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-cyan-500 transition-colors bg-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 mb-2 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-cyan-600" />
                    Orientačný čas
                  </label>
                  <input
                    type="time"
                    required
                    value={formData.arrivalTime}
                    onChange={(e) => setFormData({ ...formData, arrivalTime: e.target.value })}
                    className="w-full px-5 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-cyan-500 transition-colors bg-white"
                  />
                </div>
              </div>
            </div>

            {/* Departure Date & Time */}
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 border-2 border-blue-100">
              <h3 className="text-slate-800 mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Odchod (kedy si prevezmete auto)
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 mb-2">Dátum</label>
                  <input
                    type="date"
                    required
                    value={formData.departureDate}
                    onChange={(e) => setFormData({ ...formData, departureDate: e.target.value })}
                    className="w-full px-5 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors bg-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 mb-2 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-blue-600" />
                    Orientačný čas
                  </label>
                  <input
                    type="time"
                    required
                    value={formData.departureTime}
                    onChange={(e) => setFormData({ ...formData, departureTime: e.target.value })}
                    className="w-full px-5 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors bg-white"
                  />
                </div>
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="flex items-center gap-2 text-slate-700 mb-3">
                <FileText className="w-5 h-5 text-cyan-600" />
                <span>Poznámky (nepovinné)</span>
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-5 py-4 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-cyan-500 transition-colors text-lg resize-vertical min-h-24"
                placeholder="Akékoľvek doplňujúce informácie (napr. elektromobil, parkovanie pod prístreškom, špeciálne požiadavky...)"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={availableSpots <= 0}
              className={`w-full py-5 rounded-xl transition-all shadow-xl hover:shadow-2xl flex items-center justify-center gap-3 text-lg ${
                availableSpots > 0
                  ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white hover:from-cyan-700 hover:to-blue-700'
                  : 'bg-gray-400 text-gray-200 cursor-not-allowed'
              }`}
            >
              <Send className="w-5 h-5" />
              {availableSpots > 0 ? 'Odoslať rezerváciu' : 'Momentálne nedostupné'}
            </button>

            <p className="text-sm text-slate-500 text-center leading-relaxed">
              Po odoslaní formulára vás budeme kontaktovať telefonicky alebo emailom pre potvrdenie rezervácie a dohodnutie ďalších detailov.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}