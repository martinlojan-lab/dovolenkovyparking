import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Car } from "lucide-react";

const TOTAL_SPOTS = 3;

interface Reservation {
  id: string;
  name: string;
  car: string;
  phone: string;
  startDate: string;
  endDate: string;
  shelterParking: boolean;
}

export function AvailabilityCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [reservations, setReservations] = useState<Reservation[]>([]);

  useEffect(() => {
    // Načítaj rezervácie z localStorage
    const stored = localStorage.getItem('parkingReservations');
    if (stored) {
      setReservations(JSON.parse(stored));
    }

    // Počúvaj na zmeny rezervácií
    const handleUpdate = () => {
      const updated = localStorage.getItem('parkingReservations');
      if (updated) {
        setReservations(JSON.parse(updated));
      }
    };
    
    window.addEventListener('reservationsUpdated', handleUpdate);
    return () => window.removeEventListener('reservationsUpdated', handleUpdate);
  }, []);

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    return { daysInMonth, startingDayOfWeek, year, month };
  };

  const getReservationsForDate = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    return reservations.filter(res => {
      return dateStr >= res.startDate && dateStr <= res.endDate;
    });
  };

  const getAvailabilityColor = (count: number) => {
    if (count === 0) return 'bg-green-100 text-green-800 hover:bg-green-200';
    if (count === 1) return 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200';
    if (count === 2) return 'bg-orange-100 text-orange-800 hover:bg-orange-200';
    return 'bg-red-100 text-red-800 hover:bg-red-200';
  };

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const { daysInMonth, startingDayOfWeek, year, month } = getDaysInMonth(currentDate);
  const monthName = currentDate.toLocaleDateString('sk-SK', { month: 'long', year: 'numeric' });

  const days = [];
  const totalCells = Math.ceil((daysInMonth + startingDayOfWeek) / 7) * 7;

  for (let i = 0; i < totalCells; i++) {
    const dayNumber = i - startingDayOfWeek + 1;
    if (dayNumber > 0 && dayNumber <= daysInMonth) {
      const date = new Date(year, month, dayNumber);
      const dayReservations = getReservationsForDate(date);
      const reservedCount = dayReservations.length;
      const isToday = date.toDateString() === new Date().toDateString();
      
      days.push(
        <div
          key={i}
          className={`min-h-14 p-1.5 border border-slate-200 rounded-lg transition-all text-sm ${getAvailabilityColor(reservedCount)} ${
            isToday ? 'ring-2 ring-cyan-600' : ''
          }`}
        >
          <div className="flex justify-between items-start mb-0.5">
            <span className={`text-xs ${isToday ? 'font-bold' : ''}`}>{dayNumber}</span>
            {reservedCount > 0 && (
              <div className="flex items-center gap-0.5">
                <Car className="w-2.5 h-2.5" />
                <span className="text-[10px]">{reservedCount}/{TOTAL_SPOTS}</span>
              </div>
            )}
          </div>
          {reservedCount === TOTAL_SPOTS && (
            <div className="text-[10px] mt-0.5">Plné</div>
          )}
        </div>
      );
    } else {
      days.push(<div key={i} className="min-h-14 p-1.5"></div>);
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-4 border-2 border-cyan-100">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl text-slate-900 capitalize">{monthName}</h3>
        <div className="flex gap-2">
          <button
            onClick={previousMonth}
            className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={nextMonth}
            className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-2 mb-3 text-xs">
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-green-100 rounded border border-green-300"></div>
          <span>Voľné</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-yellow-100 rounded border border-yellow-300"></div>
          <span>1/3</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-orange-100 rounded border border-orange-300"></div>
          <span>2/3</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-red-100 rounded border border-red-300"></div>
          <span>Plné</span>
        </div>
      </div>

      {/* Weekday headers */}
      <div className="grid grid-cols-7 gap-1 mb-1">
        {['Ne', 'Po', 'Ut', 'St', 'Št', 'Pi', 'So'].map(day => (
          <div key={day} className="text-center text-slate-600 py-1 text-sm">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1">
        {days}
      </div>
    </div>
  );
}