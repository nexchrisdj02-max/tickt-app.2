import React, { useState, useEffect } from 'react';
import { QrCode, Eye, EyeOff, LogOut, Settings, BarChart3, Ticket, Home } from 'lucide-react';

// App Principal
export default function TicketApp() {
  const [user, setUser] = useState(null);
  const [screen, setScreen] = useState('login');
  const [events, setEvents] = useState([]);
  const [currentEvent, setCurrentEvent] = useState(null);

  // Cargar datos desde localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    const savedEvents = localStorage.getItem('events');
    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedEvents) setEvents(JSON.parse(savedEvents));
  }, []);

  // Guardar datos
  const saveData = (newEvents) => {
    setEvents(newEvents);
    localStorage.setItem('events', JSON.stringify(newEvents));
  };

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('currentUser', JSON.stringify(userData));
    if (userData.role === 'vendor') setScreen('vendor-dashboard');
    else setScreen('customer-shop');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentEvent(null);
    setScreen('login');
    localStorage.removeItem('currentUser');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {!user ? (
        <AuthScreen onLogin={handleLogin} />
      ) : user.role === 'vendor' ? (
        <VendorDashboard 
          user={user} 
          events={events} 
          setEvents={saveData}
          onLogout={handleLogout}
          screen={screen}
          setScreen={setScreen}
          currentEvent={currentEvent}
          setCurrentEvent={setCurrentEvent}
        />
      ) : (
        <CustomerShop 
          user={user} 
          events={events}
          setEvents={saveData}
          onLogout={handleLogout}
          screen={screen}
          setScreen={setScreen}
          currentEvent={currentEvent}
          setCurrentEvent={setCurrentEvent}
        />
      )}
    </div>
  );
}

// ===== AUTENTICACIÓN =====
function AuthScreen({ onLogin }) {
  const [view, setView] = useState('login');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'customer',
    name: '',
    phone: '',
    vendorCode: ''
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) return;

    if (view === 'register' && formData.role === 'vendor') {
      if (formData.vendorCode !== 'VENDOR2024') {
        alert('Código de vendedor inválido');
        return;
      }
    }

    const userData = {
      id: Date.now(),
      email: formData.email,
      password: formData.password,
      role: formData.role,
      name: formData.name || formData.email.split('@')[0],
      phone: formData.phone,
      createdAt: new Date().toISOString()
    };

    onLogin(userData);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-block">
            <svg className="w-16 h-16 mx-auto mb-4" viewBox="0 0 100 100" fill="none">
              <circle cx="50" cy="50" r="45" stroke="#60a5fa" strokeWidth="2"/>
              <path d="M50 20v60M30 40l40 20L30 80" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="50" cy="50" r="8" fill="#60a5fa"/>
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-white">EventPass</h1>
          <p className="text-blue-400 text-sm mt-2">Sistema de venta de entradas</p>
        </div>

        <div className="bg-slate-800 rounded-xl shadow-2xl p-8 border border-slate-700">
          <div className="flex gap-4 mb-6">
            <button
              onClick={() => setView('login')}
              className={`flex-1 py-2 rounded-lg font-semibold transition ${
                view === 'login'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
              }`}
            >
              Iniciar sesión
            </button>
            <button
              onClick={() => setView('register')}
              className={`flex-1 py-2 rounded-lg font-semibold transition ${
                view === 'register'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
              }`}
            >
              Registrarse
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {view === 'register' && (
              <>
                <input
                  type="text"
                  placeholder="Nombre completo"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none"
                />
                <input
                  type="tel"
                  placeholder="Teléfono"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none"
                />
              </>
            )}

            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none"
              required
            />

            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Contraseña"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-gray-400"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {view === 'register' && (
              <div className="space-y-2">
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="role"
                      value="customer"
                      checked={formData.role === 'customer'}
                      onChange={(e) => setFormData({...formData, role: e.target.value})}
                      className="w-4 h-4"
                    />
                    <span className="text-white">Cliente</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="role"
                      value="vendor"
                      checked={formData.role === 'vendor'}
                      onChange={(e) => setFormData({...formData, role: e.target.value})}
                      className="w-4 h-4"
                    />
                    <span className="text-white">Vendedor</span>
                  </label>
                </div>
                {formData.role === 'vendor' && (
                  <input
                    type="text"
                    placeholder="Código de vendedor"
                    value={formData.vendorCode}
                    onChange={(e) => setFormData({...formData, vendorCode: e.target.value})}
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none"
                  />
                )}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition"
            >
              {view === 'login' ? 'Iniciar sesión' : 'Crear cuenta'}
            </button>
          </form>

          {view === 'register' && formData.role === 'vendor' && (
            <p className="text-xs text-gray-400 mt-4 text-center">
              Código de vendedor: <span className="text-blue-400">VENDOR2024</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

// ===== DASHBOARD VENDEDOR =====
function VendorDashboard({ user, events, setEvents, onLogout, screen, setScreen, currentEvent, setCurrentEvent }) {
  const [creatingEvent, setCreatingEvent] = useState(false);
  const [eventForm, setEventForm] = useState({ name: '', date: '', prices: { general: '', vip: '', cumpleaños: '' } });

  const handleCreateEvent = (e) => {
    e.preventDefault();
    if (!eventForm.name || !eventForm.date || !eventForm.prices.general) return;

    const newEvent = {
      id: Date.now(),
      name: eventForm.name,
      date: eventForm.date,
      createdBy: user.id,
      createdByName: user.name,
      prices: {
        general: parseFloat(eventForm.prices.general),
        vip: parseFloat(eventForm.prices.vip) || 0,
        cumpleaños: parseFloat(eventForm.prices.cumpleaños) || 0
      },
      sales: [],
      attendees: [],
      createdAt: new Date().toISOString()
    };

    setEvents([...events, newEvent]);
    setCurrentEvent(newEvent);
    setEventForm({ name: '', date: '', prices: { general: '', vip: '', cumpleaños: '' } });
    setCreatingEvent(false);
    setScreen('vendor-event');
  };

  const userEvents = events.filter(e => e.createdBy === user.id);

  if (screen === 'vendor-event' && currentEvent) {
    return <VendorEventView user={user} event={currentEvent} events={events} setEvents={setEvents} onBack={() => setScreen('vendor-dashboard')} onLogout={onLogout} />;
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-slate-800 border-b border-slate-700 p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <Ticket className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-white font-bold">EventPass Vendedor</h1>
              <p className="text-gray-400 text-sm">Hola, {user.name}</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
          >
            <LogOut size={18} />
            Salir
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <StatCard title="Eventos creados" value={userEvents.length} icon="📅" />
          <StatCard 
            title="Entradas vendidas" 
            value={userEvents.reduce((sum, e) => sum + e.sales.length, 0)} 
            icon="🎫" 
          />
          <StatCard 
            title="Ingresos totales" 
            value={`$${userEvents.reduce((sum, e) => sum + (e.sales.reduce((s, sale) => s + sale.total, 0)), 0).toFixed(2)}`}
            icon="💰"
          />
        </div>

        <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-white">Mis eventos</h2>
            {!creatingEvent && (
              <button
                onClick={() => setCreatingEvent(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
              >
                + Crear evento
              </button>
            )}
          </div>

          {creatingEvent && (
            <form onSubmit={handleCreateEvent} className="bg-slate-700 rounded-lg p-6 mb-6 space-y-4">
              <input
                type="text"
                placeholder="Nombre del evento"
                value={eventForm.name}
                onChange={(e) => setEventForm({...eventForm, name: e.target.value})}
                className="w-full px-4 py-2 bg-slate-600 border border-slate-500 rounded-lg text-white placeholder-gray-400"
                required
              />
              <input
                type="datetime-local"
                value={eventForm.date}
                onChange={(e) => setEventForm({...eventForm, date: e.target.value})}
                className="w-full px-4 py-2 bg-slate-600 border border-slate-500 rounded-lg text-white"
                required
              />
              <div className="grid grid-cols-3 gap-4">
                <input
                  type="number"
                  placeholder="Precio General ($)"
                  step="0.01"
                  value={eventForm.prices.general}
                  onChange={(e) => setEventForm({...eventForm, prices: {...eventForm.prices, general: e.target.value}})}
                  className="px-4 py-2 bg-slate-600 border border-slate-500 rounded-lg text-white placeholder-gray-400"
                  required
                />
                <input
                  type="number"
                  placeholder="Precio VIP ($)"
                  step="0.01"
                  value={eventForm.prices.vip}
                  onChange={(e) => setEventForm({...eventForm, prices: {...eventForm.prices, vip: e.target.value}})}
                  className="px-4 py-2 bg-slate-600 border border-slate-500 rounded-lg text-white placeholder-gray-400"
                />
                <input
                  type="number"
                  placeholder="Precio Cumpleaños ($)"
                  step="0.01"
                  value={eventForm.prices.cumpleaños}
                  onChange={(e) => setEventForm({...eventForm, prices: {...eventForm.prices, cumpleaños: e.target.value}})}
                  className="px-4 py-2 bg-slate-600 border border-slate-500 rounded-lg text-white placeholder-gray-400"
                />
              </div>
              <div className="flex gap-4">
                <button type="submit" className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg transition">Crear evento</button>
                <button type="button" onClick={() => setCreatingEvent(false)} className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-2 rounded-lg transition">Cancelar</button>
              </div>
            </form>
          )}

          <div className="space-y-4">
            {userEvents.length === 0 ? (
              <p className="text-gray-400 text-center py-8">No tienes eventos aún. ¡Crea uno!</p>
            ) : (
              userEvents.map(event => (
                <div key={event.id} className="bg-slate-700 rounded-lg p-4 flex justify-between items-center hover:bg-slate-600 transition cursor-pointer" onClick={() => { setCurrentEvent(event); setScreen('vendor-event'); }}>
                  <div>
                    <h3 className="text-white font-semibold">{event.name}</h3>
                    <p className="text-gray-400 text-sm">{new Date(event.date).toLocaleDateString('es-AR')}</p>
                    <p className="text-blue-400 text-sm">{event.sales.length} entradas vendidas • ${event.sales.reduce((sum, s) => sum + s.total, 0).toFixed(2)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-300 text-sm">General: ${event.prices.general}</p>
                    {event.prices.vip > 0 && <p className="text-gray-300 text-sm">VIP: ${event.prices.vip}</p>}
                    {event.prices.cumpleaños > 0 && <p className="text-gray-300 text-sm">Cumpleaños: ${event.prices.cumpleaños}</p>}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

function VendorEventView({ user, event, events, setEvents, onBack, onLogout }) {
  const [scanningQR, setScanningQR] = useState(false);
  const [qrInput, setQrInput] = useState('');

  const handleScanQR = () => {
    // En producción, aquí irá un scanner real
    const sale = event.sales.find(s => s.qrCode === qrInput);
    if (sale) {
      if (event.attendees.find(a => a.saleId === sale.id)) {
        alert('Esta entrada ya fue ingresada');
      } else {
        const updatedEvents = events.map(e => {
          if (e.id === event.id) {
            return {...e, attendees: [...e.attendees, { saleId: sale.id, timestamp: new Date().toISOString() }]};
          }
          return e;
        });
        setEvents(updatedEvents);
        alert('✅ Entrada validada: ' + sale.customerName);
        setQrInput('');
      }
    } else {
      alert('❌ QR no válido');
    }
  };

  const stats = {
    total: event.sales.length,
    attended: event.attendees.length,
    revenue: event.sales.reduce((sum, s) => sum + s.total, 0),
    byType: {
      general: event.sales.filter(s => s.type === 'general').length,
      vip: event.sales.filter(s => s.type === 'vip').length,
      cumpleaños: event.sales.filter(s => s.type === 'cumpleaños').length
    }
  };

  return (
    <div className="min-h-screen">
      <header className="bg-slate-800 border-b border-slate-700 p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <button onClick={onBack} className="text-blue-400 hover:text-blue-300 mb-2">← Volver</button>
            <h1 className="text-2xl font-bold text-white">{event.name}</h1>
            <p className="text-gray-400">{new Date(event.date).toLocaleDateString('es-AR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
          <button onClick={onLogout} className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition">
            <LogOut size={18} /> Salir
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard title="Entradas vendidas" value={stats.total} icon="🎫" />
          <StatCard title="Asistentes" value={stats.attended} icon="👥" />
          <StatCard title="Ingresos" value={`$${stats.revenue.toFixed(2)}`} icon="💰" />
          <StatCard title="Tasa asistencia" value={stats.total > 0 ? `${Math.round((stats.attended / stats.total) * 100)}%` : '0%'} icon="📊" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Scanner QR */}
          <div className="lg:col-span-2 bg-slate-800 rounded-xl border border-slate-700 p-6">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <QrCode size={24} /> Validar entradas
            </h2>
            {!scanningQR ? (
              <button
                onClick={() => setScanningQR(true)}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition"
              >
                Escanear QR
              </button>
            ) : (
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Escanea el código QR o ingresa manualmente..."
                  value={qrInput}
                  onChange={(e) => setQrInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleScanQR()}
                  autoFocus
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
                />
                <div className="flex gap-4">
                  <button
                    onClick={handleScanQR}
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg transition"
                  >
                    Validar
                  </button>
                  <button
                    onClick={() => { setScanningQR(false); setQrInput(''); }}
                    className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-2 rounded-lg transition"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Stats por tipo */}
          <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
            <h3 className="text-lg font-bold text-white mb-4">Entradas por tipo</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-300">General</span>
                <span className="bg-blue-600 text-white px-3 py-1 rounded-full">{stats.byType.general}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">VIP</span>
                <span className="bg-purple-600 text-white px-3 py-1 rounded-full">{stats.byType.vip}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Cumpleaños</span>
                <span className="bg-pink-600 text-white px-3 py-1 rounded-full">{stats.byType.cumpleaños}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Entradas vendidas */}
        <div className="bg-slate-800 rounded-xl border border-slate-700 p-6 mt-6">
          <h2 className="text-xl font-bold text-white mb-4">Últimas ventas</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-gray-300">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left py-3 px-4 font-semibold text-white">Cliente</th>
                  <th className="text-left py-3 px-4 font-semibold text-white">Tipo</th>
                  <th className="text-left py-3 px-4 font-semibold text-white">Precio</th>
                  <th className="text-left py-3 px-4 font-semibold text-white">Estado</th>
                </tr>
              </thead>
              <tbody>
                {event.sales.map(sale => (
                  <tr key={sale.id} className="border-b border-slate-700 hover:bg-slate-700">
                    <td className="py-3 px-4">{sale.customerName}</td>
                    <td className="py-3 px-4 capitalize">{sale.type}</td>
                    <td className="py-3 px-4">${sale.total.toFixed(2)}</td>
                    <td className="py-3 px-4">
                      {event.attendees.find(a => a.saleId === sale.id) ? (
                        <span className="text-green-400">✓ Ingresó</span>
                      ) : (
                        <span className="text-yellow-400">⏳ Pendiente</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

// ===== TIENDA PARA CLIENTES =====
function CustomerShop({ user, events, setEvents, onLogout, screen, setScreen, currentEvent, setCurrentEvent }) {
  const [cart, setCart] = useState([]);
  const activeEvents = events.filter(e => new Date(e.date) >= new Date());

  if (screen === 'event-detail' && currentEvent) {
    return <EventDetail user={user} event={currentEvent} events={events} setEvents={setEvents} cart={cart} setCart={setCart} onBack={() => setScreen('customer-shop')} onLogout={onLogout} />;
  }

  if (screen === 'checkout') {
    return <Checkout user={user} cart={cart} setCart={setCart} event={currentEvent} events={events} setEvents={setEvents} onBack={() => setScreen('customer-shop')} onLogout={onLogout} />;
  }

  if (screen === 'tickets') {
    return <MyTickets user={user} events={events} onBack={() => setScreen('customer-shop')} onLogout={onLogout} />;
  }

  return (
    <div className="min-h-screen">
      <header className="bg-slate-800 border-b border-slate-700 p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <Ticket className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-white font-bold">EventPass</h1>
              <p className="text-gray-400 text-sm">Hola, {user.name}</p>
            </div>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => setScreen('tickets')}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
            >
              <Ticket size={18} /> Mis entradas
            </button>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
            >
              <LogOut size={18} /> Salir
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-4">Eventos disponibles</h2>
          {activeEvents.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">No hay eventos disponibles en este momento</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeEvents.map(event => (
                <div key={event.id} className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden hover:border-blue-500 transition cursor-pointer" onClick={() => { setCurrentEvent(event); setScreen('event-detail'); }}>
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 h-32 relative">
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-bold text-lg">{event.name}</h3>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-gray-400 text-sm mb-4">{new Date(event.date).toLocaleDateString('es-AR')}</p>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">General</span>
                        <span className="text-blue-400 font-semibold">${event.prices.general.toFixed(2)}</span>
                      </div>
                      {event.prices.vip > 0 && (
                        <div className="flex justify-between items-center">
                          <span className="text-gray-300">VIP</span>
                          <span className="text-purple-400 font-semibold">${event.prices.vip.toFixed(2)}</span>
                        </div>
                      )}
                      {event.prices.cumpleaños > 0 && (
                        <div className="flex justify-between items-center">
                          <span className="text-gray-300">Cumpleaños</span>
                          <span className="text-pink-400 font-semibold">${event.prices.cumpleaños.toFixed(2)}</span>
                        </div>
                      )}
                    </div>
                    <button className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition font-semibold">
                      Ver detalles
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function EventDetail({ user, event, events, setEvents, cart, setCart, onBack, onLogout }) {
  const [quantities, setQuantities] = useState({ general: 0, vip: 0, cumpleaños: 0 });

  const handleAddToCart = (type) => {
    if (quantities[type] === 0) return;
    
    // Verificar límite de 3 entradas por tipo
    const total = quantities.general + quantities.vip + quantities.cumpleaños;
    if (total > 3) {
      alert('Máximo 3 entradas por compra');
      return;
    }

    const items = [];
    for (let i = 0; i < quantities[type]; i++) {
      items.push({ type, price: event.prices[type], eventId: event.id });
    }
    setCart([...cart, ...items]);
    setQuantities({ general: 0, vip: 0, cumpleaños: 0 });
    alert('✅ Agregado al carrito');
  };

  const totalCart = cart.filter(item => item.eventId === event.id).reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen">
      <header className="bg-slate-800 border-b border-slate-700 p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <button onClick={onBack} className="text-blue-400 hover:text-blue-300">← Volver</button>
          <button onClick={onLogout} className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition">
            <LogOut size={18} /> Salir
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Detalles del evento */}
          <div className="lg:col-span-2">
            <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 h-48"></div>
              <div className="p-6">
                <h1 className="text-3xl font-bold text-white mb-2">{event.name}</h1>
                <p className="text-gray-400 mb-6">
                  {new Date(event.date).toLocaleDateString('es-AR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                </p>
                <p className="text-gray-300">Creado por: <span className="text-blue-400">{event.createdByName}</span></p>
              </div>
            </div>
          </div>

          {/* Carrito y compra */}
          <div className="bg-slate-800 rounded-xl border border-slate-700 p-6 h-fit">
            <h2 className="text-xl font-bold text-white mb-4">Selecciona entradas</h2>
            <div className="space-y-4 mb-6">
              {[
                { type: 'general', label: 'General', price: event.prices.general },
                { type: 'vip', label: 'VIP', price: event.prices.vip, hidden: event.prices.vip === 0 },
                { type: 'cumpleaños', label: 'Cumpleaños', price: event.prices.cumpleaños, hidden: event.prices.cumpleaños === 0 }
              ].map(cat => !cat.hidden && (
                <div key={cat.type} className="bg-slate-700 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-3">
                    <div>
                      <p className="text-white font-semibold">{cat.label}</p>
                      <p className="text-blue-400">${cat.price.toFixed(2)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setQuantities({...quantities, [cat.type]: Math.max(0, quantities[cat.type] - 1)})}
                      className="bg-slate-600 hover:bg-slate-500 text-white w-8 h-8 rounded flex items-center justify-center"
                    >
                      −
                    </button>
                    <input
                      type="number"
                      min="0"
                      max="3"
                      value={quantities[cat.type]}
                      onChange={(e) => setQuantities({...quantities, [cat.type]: Math.min(3, parseInt(e.target.value) || 0)})}
                      className="flex-1 bg-slate-600 text-white text-center rounded py-1"
                    />
                    <button
                      onClick={() => setQuantities({...quantities, [cat.type]: Math.min(3, quantities[cat.type] + 1)})}
                      className="bg-slate-600 hover:bg-slate-500 text-white w-8 h-8 rounded flex items-center justify-center"
                    >
                      +
                    </button>
                  </div>
                  {quantities[cat.type] > 0 && (
                    <button
                      onClick={() => handleAddToCart(cat.type)}
                      className="w-full mt-2 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded transition text-sm"
                    >
                      Agregar al carrito
                    </button>
                  )}
                </div>
              ))}
            </div>

            {cart.filter(item => item.eventId === event.id).length > 0 && (
              <div className="border-t border-slate-600 pt-4">
                <p className="text-gray-400 mb-2">En tu carrito:</p>
                <p className="text-2xl font-bold text-white mb-4">${totalCart.toFixed(2)}</p>
                <button
                  onClick={() => {
                    if (cart.length === 0) return;
                    // En checkout se recopilan datos
                  }}
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition"
                >
                  Continuar a pago
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

function Checkout({ user, cart, setCart, event, events, setEvents, onBack, onLogout }) {
  const [step, setStep] = useState(1);
  const [customerData, setCustomerData] = useState({
    fullName: '',
    birthDate: '',
    document: ''
  });
  const [processing, setProcessing] = useState(false);

  const eventCart = cart.filter(item => item.eventId === event.id);
  const total = eventCart.reduce((sum, item) => sum + item.price, 0);

  const handleSubmitData = (e) => {
    e.preventDefault();
    if (!customerData.fullName || !customerData.birthDate || !customerData.document) {
      alert('Completa todos los datos');
      return;
    }
    setStep(2);
  };

  const handleCompletePayment = async () => {
    setProcessing(true);
    
    // Simular procesamiento de pago (en prod sería Mercado Pago)
    setTimeout(() => {
      const sales = eventCart.map(item => ({
        id: Date.now() + Math.random(),
        customerId: user.id,
        customerName: customerData.fullName,
        type: item.type,
        total: item.price,
        qrCode: `QR-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        purchasedAt: new Date().toISOString()
      }));

      const updatedEvents = events.map(e => {
        if (e.id === event.id) {
          return {...e, sales: [...e.sales, ...sales]};
        }
        return e;
      });

      setEvents(updatedEvents);
      setCart(cart.filter(item => item.eventId !== event.id));
      setProcessing(false);
      alert('✅ Compra exitosa! Verifica tus entradas');
      onBack();
    }, 2000);
  };

  return (
    <div className="min-h-screen">
      <header className="bg-slate-800 border-b border-slate-700 p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <button onClick={onBack} className="text-blue-400 hover:text-blue-300">← Volver</button>
          <button onClick={onLogout} className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition">
            <LogOut size={18} /> Salir
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-6">
        {step === 1 ? (
          <div className="bg-slate-800 rounded-xl border border-slate-700 p-8">
            <h1 className="text-2xl font-bold text-white mb-6">Datos personales</h1>
            <form onSubmit={handleSubmitData} className="space-y-4">
              <input
                type="text"
                placeholder="Nombre completo"
                value={customerData.fullName}
                onChange={(e) => setCustomerData({...customerData, fullName: e.target.value})}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-400"
                required
              />
              <input
                type="date"
                value={customerData.birthDate}
                onChange={(e) => setCustomerData({...customerData, birthDate: e.target.value})}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
                required
              />
              <input
                type="text"
                placeholder="Número de documento"
                value={customerData.document}
                onChange={(e) => setCustomerData({...customerData, document: e.target.value})}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-400"
                required
              />
              <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition">
                Continuar
              </button>
            </form>
          </div>
        ) : (
          <div className="bg-slate-800 rounded-xl border border-slate-700 p-8">
            <h1 className="text-2xl font-bold text-white mb-6">Resumen de compra</h1>
            <div className="space-y-4 mb-6">
              <div className="bg-slate-700 rounded-lg p-4">
                <p className="text-gray-400">Evento</p>
                <p className="text-xl font-semibold text-white">{event.name}</p>
              </div>
              <div className="bg-slate-700 rounded-lg p-4">
                <p className="text-gray-400">Cliente</p>
                <p className="text-white">{customerData.fullName}</p>
              </div>
              <div className="bg-slate-700 rounded-lg p-4">
                <p className="text-gray-400 mb-2">Entradas</p>
                {eventCart.map((item, i) => (
                  <div key={i} className="flex justify-between text-white">
                    <span className="capitalize">{item.type}</span>
                    <span>${item.price.toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="bg-blue-900 border border-blue-600 rounded-lg p-4">
                <p className="text-gray-300 mb-2">Total a pagar</p>
                <p className="text-3xl font-bold text-blue-400">${total.toFixed(2)}</p>
              </div>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => setStep(1)}
                className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-3 rounded-lg font-semibold transition"
              >
                Atrás
              </button>
              <button
                onClick={handleCompletePayment}
                disabled={processing}
                className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white py-3 rounded-lg font-semibold transition"
              >
                {processing ? 'Procesando...' : 'Pagar ahora'}
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

function MyTickets({ user, events, onBack, onLogout }) {
  const myTickets = events.flatMap(event =>
    event.sales
      .filter(sale => sale.customerId === user.id)
      .map(sale => ({ ...sale, eventName: event.name, eventId: event.id }))
  );

  return (
    <div className="min-h-screen">
      <header className="bg-slate-800 border-b border-slate-700 p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <button onClick={onBack} className="text-blue-400 hover:text-blue-300">← Volver</button>
          <button onClick={onLogout} className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition">
            <LogOut size={18} /> Salir
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        <h1 className="text-2xl font-bold text-white mb-6">Mis entradas</h1>
        {myTickets.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">No tienes entradas aún</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {myTickets.map(ticket => (
              <div key={ticket.id} className="bg-slate-800 rounded-xl border border-slate-700 p-6">
                <h3 className="text-lg font-bold text-white mb-2">{ticket.eventName}</h3>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-gray-300">
                    <span>Tipo:</span>
                    <span className="capitalize font-semibold">{ticket.type}</span>
                  </div>
                  <div className="flex justify-between text-gray-300">
                    <span>Precio:</span>
                    <span className="font-semibold">${ticket.total.toFixed(2)}</span>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-lg flex items-center justify-center mb-4 aspect-square">
                  <div className="text-center">
                    <p className="text-xs text-gray-600 mb-2">QR CODE</p>
                    <p className="text-xs text-gray-700 break-all font-mono">{ticket.qrCode}</p>
                  </div>
                </div>
                <p className="text-xs text-gray-400">Comprado: {new Date(ticket.purchasedAt).toLocaleDateString('es-AR')}</p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

// ===== COMPONENTES REUTILIZABLES =====
function StatCard({ title, value, icon }) {
  return (
    <div className="bg-slate-800 rounded-lg border border-slate-700 p-4">
      <p className="text-gray-400 text-sm">{title}</p>
      <div className="flex items-center gap-3 mt-2">
        <span className="text-3xl">{icon}</span>
        <p className="text-2xl font-bold text-white">{value}</p>
      </div>
    </div>
  );
}