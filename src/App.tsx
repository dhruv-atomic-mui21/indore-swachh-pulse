import { useState } from 'react';
import { Leaf, Route, Sparkles } from 'lucide-react';
import { CitizenGamification } from './components/CitizenGamification';
import { CollectionOptimization } from './components/CollectionOptimization';

type ActiveTab = 'citizen' | 'collection';

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('citizen');
  const [coins, setCoins] = useState<number>(340);
  const [streak, setStreak] = useState<number>(24);

  const handleAddCoins = (amount: number) => {
    setCoins((prev) => prev + amount);
    setStreak((prev) => prev + 1);
  };

  const handleSpendCoins = (amount: number) => {
    if (coins < amount) return false;
    setCoins((prev) => prev - amount);
    return true;
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <div className="brand-badge">
              <Leaf size={22} />
            </div>
            <div>
              <div className="brand-title">
                SwachhPulse Indore
                <span className="brand-pill">Indore · MP</span>
              </div>
              <div className="brand-sub">
                6-Bin Citizen Gamification &amp; Smart Tipper Route Optimization
              </div>
            </div>
          </div>

          <nav className="nav-tabs" aria-label="Workspace views">
            <button
              className={`nav-tab ${activeTab === 'citizen' ? 'active' : ''}`}
              onClick={() => setActiveTab('citizen')}
            >
              <Sparkles size={16} />
              Citizen Gamification
            </button>
            <button
              className={`nav-tab ${activeTab === 'collection' ? 'active' : ''}`}
              onClick={() => setActiveTab('collection')}
            >
              <Route size={16} />
              IMC Collection Ops
            </button>
          </nav>
        </div>
      </header>

      <main className="main-content">
        {activeTab === 'citizen' ? (
          <CitizenGamification
            coins={coins}
            streak={streak}
            onAddCoins={handleAddCoins}
            onSpendCoins={handleSpendCoins}
          />
        ) : (
          <CollectionOptimization />
        )}
      </main>

      <footer className="footer">
        SwachhPulse Indore Prototype · Built for &ldquo;The Rise of New India&rdquo; (Indore &amp; Madhya Pradesh Regional Growth) · Simulated IMC Telemetry
      </footer>
    </div>
  );
}

export default App;
