import { useState, useEffect } from "react";
import { Lock, Trash2, Calendar, Car, User, Phone, Shield, X, Printer, Download } from "lucide-react";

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
  carSeat?: string;
  createdAt: string;
}

const ADMIN_PASSWORD = "parking2024"; // Zmeňte toto heslo!

export function AdminPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isAuthenticated) {
      loadReservations();
    }
  }, [isAuthenticated]);

  const loadReservations = () => {
    const stored = localStorage.getItem('parkingReservations');
    if (stored) {
      const data = JSON.parse(stored);
      // Zoraď podľa dátumu
      data.sort((a: Reservation, b: Reservation) => 
        new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
      );
      setReservations(data);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setError("");
      loadReservations();
    } else {
      setError("Nesprávne heslo!");
      setPassword("");
    }
  };

  const handleDelete = (id: string) => {
    if (confirm("Naozaj chcete vymazať túto rezerváciu?")) {
      const updated = reservations.filter(res => res.id !== id);
      setReservations(updated);
      localStorage.setItem('parkingReservations', JSON.stringify(updated));
      
      // Trigger event pre aktualizáciu kalendára
      window.dispatchEvent(new Event('reservationsUpdated'));
    }
  };

  const formatDate = (date: string, time: string) => {
    const d = new Date(date);
    return `${d.toLocaleDateString('sk-SK')} ${time}`;
  };

  const isUpcoming = (startDate: string) => {
    return new Date(startDate) >= new Date();
  };

  const isPast = (endDate: string) => {
    return new Date(endDate) < new Date();
  };

  const handlePrint = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;
    
    const printContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Rezervácie - Dovolenkový Parking</title>
          <style>
            body { 
              font-family: Arial, sans-serif; 
              padding: 20px;
              max-width: 1200px;
              margin: 0 auto;
            }
            h1 { 
              color: #0891b2; 
              border-bottom: 3px solid #0891b2;
              padding-bottom: 10px;
            }
            .summary {
              background: #f0f9ff;
              padding: 15px;
              border-radius: 8px;
              margin: 20px 0;
            }
            table { 
              width: 100%; 
              border-collapse: collapse; 
              margin-top: 20px;
            }
            th { 
              background: #0891b2; 
              color: white; 
              padding: 12px; 
              text-align: left;
              font-weight: bold;
            }
            td { 
              padding: 10px; 
              border-bottom: 1px solid #e2e8f0;
            }
            tr:nth-child(even) { 
              background: #f8fafc; 
            }
            .past { 
              opacity: 0.6; 
              background: #f1f5f9 !important;
            }
            .upcoming { 
              background: #ecfdf5 !important; 
            }
            .current { 
              background: #cffafe !important; 
            }
            .notes {
              background: #fef3c7;
              padding: 5px 10px;
              border-radius: 4px;
              font-size: 12px;
              display: inline-block;
              margin-top: 5px;
            }
            @media print {
              body { padding: 0; }
              .no-print { display: none; }
            }
          </style>
        </head>
        <body>
          <h1>🚗 Dovolenkový Parking - Prehľad rezervácií</h1>
          <div class="summary">
            <strong>Vytlačené:</strong> ${new Date().toLocaleString('sk-SK')}<br>
            <strong>Celkom rezervácií:</strong> ${reservations.length}<br>
            <strong>Aktívne:</strong> ${reservations.filter(r => !isPast(r.endDate)).length}
          </div>
          <table>
            <thead>
              <tr>
                <th>Meno</th>
                <th>Kontakt</th>
                <th>Auto</th>
                <th>Príchod</th>
                <th>Odchod</th>
                <th>Destinácia</th>
                <th>Poznámky</th>
              </tr>
            </thead>
            <tbody>
              ${reservations.map(res => `
                <tr class="${isPast(res.endDate) ? 'past' : isUpcoming(res.startDate) ? 'upcoming' : 'current'}">
                  <td><strong>${res.name}</strong><br>${res.passengers} ${res.passengers === '1' ? 'osoba' : 'osoby'}</td>
                  <td>${res.phone}</td>
                  <td>${res.car}</td>
                  <td>${formatDate(res.startDate, res.startTime)}</td>
                  <td>${formatDate(res.endDate, res.endTime)}</td>
                  <td>${res.destination}</td>
                  <td>${res.notes ? `<div class="notes">${res.notes}</div>` : '-'}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
          <div style="margin-top: 30px; text-align: center; color: #64748b; font-size: 12px;">
            www.dovolenkovyparking.sk • 0917 374 592
          </div>
        </body>
      </html>
    `;
    
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.print();
  };

  const handleExportCSV = () => {
    const headers = ['Meno', 'Telefón', 'Auto', 'Počet osôb', 'Destinácia', 'Príchod (dátum)', 'Príchod (čas)', 'Odchod (dátum)', 'Odchod (čas)', 'Poznámky'];
    const rows = reservations.map(res => [
      res.name,
      res.phone,
      res.car,
      res.passengers,
      res.destination,
      res.startDate,
      res.startTime,
      res.endDate,
      res.endTime,
      res.notes || ''
    ]);
    
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');
    
    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `rezervacie_${new Date().toISOString().split('T')[0]}.csv`);
    link.click();
  };

  const handleExportTXT = () => {
    const header = `
═══════════════════════════════════════════════════════════════════
    DOVOLENKOVÝ PARKING - PREHĽAD REZERVÁCIÍ
═══════════════════════════════════════════════════════════════════

Vytvorené: ${new Date().toLocaleString('sk-SK')}
Celkom rezervácií: ${reservations.length}
Aktívne rezervácie: ${reservations.filter(r => !isPast(r.endDate)).length}

───────────────────────────────────────────────────────────────────
`;

    const reservationsList = reservations.map((res, index) => {
      const status = isPast(res.endDate) ? '✓ UKONČENÁ' : isUpcoming(res.startDate) ? '⏳ BUDÚCA' : '🚗 AKTUÁLNA';
      
      return `
REZERVÁCIA #${index + 1} ${status}
───────────────────────────────────────────────────────────────────
👤 Meno:         ${res.name}
📞 Telefón:      ${res.phone}
🚗 Auto:         ${res.car}
👥 Počet osôb:   ${res.passengers} ${res.passengers === '1' ? 'osoba' : 'osoby'}
✈️  Destinácia:   ${res.destination}
${res.carSeat && res.carSeat === 'ÁNO' ? '👶 Sedačka:     Potrebujú autosedačku pre dieťa\n' : ''}
📅 PRÍCHOD (odovzdanie auta):
   Dátum:  ${new Date(res.startDate).toLocaleDateString('sk-SK')}
   Čas:    ${res.startTime}

📅 ODCHOD (prevzatie auta):
   Dátum:  ${new Date(res.endDate).toLocaleDateString('sk-SK')}
   Čas:    ${res.endTime}

${res.notes ? `📝 Poznámky: ${res.notes}\n` : ''}`;
    }).join('\n');

    const footer = `
═══════════════════════════════════════════════════════════════════
    www.dovolenkovyparking.sk • 0917 374 592
═══════════════════════════════════════════════════════════════════
`;

    const txtContent = header + reservationsList + footer;
    
    const blob = new Blob([txtContent], { type: 'text/plain;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `rezervacie_${new Date().toISOString().split('T')[0]}.txt`);
    link.click();
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 p-4 bg-slate-800 text-white rounded-full shadow-2xl hover:bg-slate-900 transition-all hover:scale-110 z-50"
        title="Admin panel"
      >
        <Shield className="w-6 h-6" />
      </button>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 text-white p-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6" />
            <h2 className="text-2xl">Admin Panel - Správa rezervácií</h2>
          </div>
          <button
            onClick={() => {
              setIsOpen(false);
              setIsAuthenticated(false);
              setPassword("");
            }}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-auto p-6">
          {!isAuthenticated ? (
            <div className="max-w-md mx-auto mt-8">
              <div className="bg-slate-50 rounded-2xl p-8 border-2 border-slate-200">
                <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Lock className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl text-slate-900 mb-6 text-center">
                  Prihláste sa do admin panelu
                </h3>
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="block text-slate-700 mb-2">Heslo</label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-cyan-500"
                      placeholder="Zadajte heslo"
                      autoFocus
                    />
                  </div>
                  {error && (
                    <div className="bg-red-50 text-red-700 px-4 py-3 rounded-lg border border-red-200">
                      {error}
                    </div>
                  )}
                  <button
                    type="submit"
                    className="w-full py-3 bg-slate-800 text-white rounded-xl hover:bg-slate-900 transition-colors"
                  >
                    Prihlásiť sa
                  </button>
                </form>
                {/* Heslo odstránené z bezpečnostných dôvodov */}
              </div>
            </div>
          ) : (
            <div>
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="text-xl text-slate-900">
                    Celkom rezervácií: <span className="text-cyan-600">{reservations.length}</span>
                  </h3>
                  <p className="text-slate-600">Kliknutím na rezerváciu ju vymažete</p>
                </div>
                <button
                  onClick={loadReservations}
                  className="px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors"
                >
                  Obnoviť
                </button>
              </div>

              {reservations.length === 0 ? (
                <div className="bg-slate-50 rounded-2xl p-12 text-center border-2 border-dashed border-slate-300">
                  <Calendar className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                  <h4 className="text-xl text-slate-600 mb-2">Žiadne rezervácie</h4>
                  <p className="text-slate-500">Keď niekto vyplní formulár, rezervácie sa objavia tu</p>
                </div>
              ) : (
                <div className="grid gap-4">
                  {reservations.map((res) => (
                    <div
                      key={res.id}
                      className={`bg-white rounded-xl shadow-lg border-2 p-6 transition-all hover:shadow-xl ${
                        isPast(res.endDate) 
                          ? 'border-slate-200 opacity-60' 
                          : isUpcoming(res.startDate)
                          ? 'border-green-300 bg-green-50/30'
                          : 'border-cyan-300 bg-cyan-50/30'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 grid md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <User className="w-4 h-4 text-cyan-600" />
                              <span className="text-slate-900">{res.name}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Phone className="w-4 h-4 text-cyan-600" />
                              <a href={`tel:${res.phone}`} className="text-cyan-600 hover:underline">
                                {res.phone}
                              </a>
                            </div>
                            <div className="flex items-center gap-2">
                              <Car className="w-4 h-4 text-cyan-600" />
                              <span className="text-slate-700">{res.car}</span>
                            </div>
                            {res.notes && (
                              <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                                <Shield className="w-3 h-3" />
                                {res.notes}
                              </div>
                            )}
                            {res.carSeat && res.carSeat === 'ÁNO' && (
                              <div className="inline-flex items-center gap-2 px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-sm">
                                👶 Autosedačka pre dieťa
                              </div>
                            )}
                          </div>
                          
                          <div className="space-y-2">
                            <div>
                              <div className="text-sm text-slate-600 mb-1">Príchod:</div>
                              <div className="text-slate-900">{formatDate(res.startDate, res.startTime)}</div>
                            </div>
                            <div>
                              <div className="text-sm text-slate-600 mb-1">Odchod:</div>
                              <div className="text-slate-900">{formatDate(res.endDate, res.endTime)}</div>
                            </div>
                            <div className="text-sm text-slate-600">
                              Do: {res.destination} • {res.passengers} {res.passengers === "1" ? "osoba" : "osoby"}
                            </div>
                          </div>
                        </div>

                        <button
                          onClick={() => handleDelete(res.id)}
                          className="p-3 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors flex-shrink-0"
                          title="Vymazať rezerváciu"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>

                      {isPast(res.endDate) && (
                        <div className="mt-3 text-sm text-slate-500 italic">
                          ✓ Ukončená rezervácia
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
        
        {isAuthenticated && reservations.length > 0 && (
          <div className="bg-slate-50 p-4 border-t border-slate-200">
            <div className="flex gap-3 justify-center">
              <button
                onClick={handlePrint}
                className="flex items-center gap-2 px-6 py-3 bg-slate-800 text-white rounded-lg hover:bg-slate-900 transition-colors shadow-lg"
              >
                <Printer className="w-5 h-5" />
                Vytlačiť
              </button>
              <button
                onClick={handleExportCSV}
                className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors shadow-lg"
              >
                <Download className="w-5 h-5" />
                Exportovať CSV
              </button>
              <button
                onClick={handleExportTXT}
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-lg"
              >
                <Download className="w-5 h-5" />
                Exportovať TXT
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}