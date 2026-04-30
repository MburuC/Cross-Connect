import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Eucharist from './pages/Eucharist';
import Saints from './pages/Saints';
import Rosary from './pages/Rosary';
import Adoration from './pages/Adoration';
import Marian from './pages/Marian';
import Franciscan from './pages/Franciscan';
import History from './pages/History';
import DailyReadings from './pages/DailyReadings';
import PrayerCorner from './pages/PrayerCorner';
import QA from './pages/QA';
import Chat from './pages/Chat';
import Materials from './pages/Materials';
import Sacraments from './pages/Sacraments';
import PrayerWall from './pages/PrayerWall';
import CandleLighting from './pages/CandleLighting';
import Widgets from './components/Widgets';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/eucharist" element={<Eucharist />} />
            <Route path="/saints" element={<Saints />} />
            <Route path="/rosary" element={<Rosary />} />
            <Route path="/adoration" element={<Adoration />} />
            <Route path="/marian" element={<Marian />} />
            <Route path="/franciscan" element={<Franciscan />} />
            <Route path="/history" element={<History />} />
            <Route path="/readings" element={<DailyReadings />} />
            <Route path="/prayers" element={<PrayerCorner />} />
            <Route path="/qa" element={<QA />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/materials" element={<Materials />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/sacraments" element={<Sacraments />} />
            <Route path="/prayer-wall" element={<PrayerWall />} />
            <Route path="/candle-lighting" element={<CandleLighting />} />
          </Routes>
          <Footer />
        </main>
      </div>
    </Router>
  );
}

export default App;
