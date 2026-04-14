import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/layout/Hero';
import { Explore } from './pages/Explore';
import { Detail } from './pages/Detail';
import { Booking } from './pages/Booking';
import { Payment } from './pages/Payment';
import { History } from './pages/History';
import { Login } from './pages/Login';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<><Hero /><Explore /></>} />
              <Route path="/detail/:id" element={<Detail />} />
              <Route path="/booking/:id" element={<Booking />} />
              <Route path="/payment" element={<Payment />} />
              <Route path="/history" element={<History />} />
              <Route path="/login" element={<Login />} />
            </Routes>
          </main>
          
          {/* Simple Footer */}
          <footer className="border-t border-[var(--color-secondary)] py-8 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-[var(--color-text-muted)]">
              <p>&copy; 2026 Premium Villa Booking. All rights reserved.</p>
            </div>
          </footer>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
