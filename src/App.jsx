import {useState} from 'react';
import BookingForm from './BookingForm.jsx';
import MyBookingsView from './MyBookingsView.jsx';
import RoomsView from './RoomsView.jsx';

const TABS = [
  {id: 'booking', label: 'Đặt phòng'},
  {id: 'rooms', label: 'Phòng họp'},
  {id: 'my-bookings', label: 'Lịch của tôi'},
];

export default function App() {
  const [activeTab, setActiveTab] = useState('booking');
  const [prefill, setPrefill] = useState(null);

  const handleQuickBook = (roomId, date) => {
    setPrefill({roomId: String(roomId), date, token: Date.now()});
    setActiveTab('booking');
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-inner">
          <span className="brand-title">Đặt phòng họp</span>
          <nav className="nav-tabs" aria-label="Điều hướng chính">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  className={isActive ? 'nav-tab nav-tab-active' : 'nav-tab'}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="main-container">
        {activeTab === 'booking' && <BookingForm prefill={prefill} />}
        {activeTab === 'rooms' && <RoomsView onQuickBook={handleQuickBook} />}
        {activeTab === 'my-bookings' && <MyBookingsView />}
      </main>
    </div>
  );
}
