import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { FloatingChat } from './components/FloatingChat';
import { QuickActionCards } from './components/QuickActionCards';
import { Home } from './pages/Home';
import { AIMoneyLab } from './pages/AIMoneyLab';
import { AITwins } from './pages/AITwins';
import { Communities } from './pages/Communities';
import { DigitalProducts } from './pages/DigitalProducts';
import { BookWithKristine } from './pages/BookWithKristine';
import { AIMusicStudio } from './pages/AIMusicStudio';

function App() {
  return (
    <Router>
      <div className="min-h-screen relative">
        <div className="fixed inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-black -z-10" />
        <div className="fixed top-0 left-0 w-[600px] h-[600px] bg-teal-500/20 rounded-full blur-[120px] -z-10" />
        <div className="fixed bottom-0 right-0 w-[600px] h-[600px] bg-blue-500/20 rounded-full blur-[120px] -z-10" />
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-[100px] -z-10" />

        <Navigation />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ai-money-lab" element={<AIMoneyLab />} />
          <Route path="/ai-twins" element={<AITwins />} />
          <Route path="/ai-music-studio" element={<AIMusicStudio />} />
          <Route path="/digital-products" element={<DigitalProducts />} />
          <Route path="/communities" element={<Communities />} />
          <Route path="/book" element={<BookWithKristine />} />
        </Routes>

        <QuickActionCards />
        <FloatingChat />
      </div>
    </Router>
  );
}

export default App;
