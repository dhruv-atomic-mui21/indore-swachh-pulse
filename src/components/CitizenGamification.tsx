import { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Coins,
  Flame,
  Gift,
  QrCode,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import {
  REWARDS,
  SAMPLE_WASTE_ITEMS,
  SIX_BINS,
  WARD_LEADERBOARD,
  type BinCategory,
  type WasteItem,
} from '../data/indoreData';

interface CitizenGamificationProps {
  coins: number;
  streak: number;
  onAddCoins: (amount: number) => void;
  onSpendCoins: (amount: number) => boolean;
}

export function CitizenGamification({
  coins,
  streak,
  onAddCoins,
  onSpendCoins,
}: CitizenGamificationProps) {
  const [selectedItem, setSelectedItem] = useState<WasteItem>(SAMPLE_WASTE_ITEMS[0]);
  const [feedback, setFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);
  const [redeemedIds, setRedeemedIds] = useState<string[]>([]);

  const handleDropIntoBin = (binId: BinCategory) => {
    const binSpec = SIX_BINS.find((b) => b.id === binId)!;
    if (binId === selectedItem.category) {
      onAddCoins(selectedItem.coins);
      setFeedback({
        ok: true,
        message: `+${selectedItem.coins} Swachh Coins! "${selectedItem.name}" routed to ${binSpec.destination}. ${selectedItem.tip}`,
      });
    } else {
      const correctBin = SIX_BINS.find((b) => b.id === selectedItem.category)!;
      setFeedback({
        ok: false,
        message: `Contamination alert! "${selectedItem.name}" belongs in ${correctBin.name} (${correctBin.hindiName}), not ${binSpec.name}.`,
      });
    }
  };

  const handleAutoClassify = () => {
    const correctBin = SIX_BINS.find((b) => b.id === selectedItem.category)!;
    onAddCoins(selectedItem.coins);
    setFeedback({
      ok: true,
      message: `Edge-AI Vision classified "${selectedItem.name}" → ${correctBin.name} (99.2% conf). +${selectedItem.coins} Swachh Coins awarded!`,
    });
  };

  const handleRedeem = (id: string, cost: number, title: string) => {
    if (redeemedIds.includes(id)) return;
    const ok = onSpendCoins(cost);
    if (ok) {
      setRedeemedIds((prev) => [...prev, id]);
      setFeedback({
        ok: true,
        message: `Redeemed "${title}"! Voucher synced to your IMC Household QR.`,
      });
    } else {
      setFeedback({
        ok: false,
        message: `Need ${cost - coins} more Swachh Coins to unlock "${title}".`,
      });
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Household Status Strip */}
      <div className="kpi-grid" style={{ marginBottom: 0 }}>
        <div className="card kpi-card">
          <div className="kpi-label">
            <span>Swachh Coins</span>
            <Coins size={16} color="#d97706" />
          </div>
          <div className="kpi-value mono">{coins}</div>
          <div className="kpi-delta">Ward 46 · Palasia Household #402</div>
        </div>

        <div className="card kpi-card">
          <div className="kpi-label">
            <span>6-Bin Streak</span>
            <Flame size={16} color="#ea580c" />
          </div>
          <div className="kpi-value mono">{streak} Days</div>
          <div className="kpi-delta">Top 3% in Indore Zone 11</div>
        </div>

        <div className="card kpi-card">
          <div className="kpi-label">
            <span>Bio-CNG Offset</span>
            <Award size={16} color="#0f766e" />
          </div>
          <div className="kpi-value mono">18.4 kg</div>
          <div className="kpi-delta">Powers 42 km of iBus transit</div>
        </div>

        <div className="card kpi-card">
          <div className="kpi-label">
            <span>Household QR</span>
            <QrCode size={16} color="#1d4ed8" />
          </div>
          <div className="kpi-value mono" style={{ fontSize: '1.15rem', paddingTop: '6px' }}>
            IND-W46-0402
          </div>
          <div className="kpi-delta">Verified by Safai Mitra at 07:45 AM</div>
        </div>
      </div>

      <div className="two-col">
        {/* Left: Interactive 6-Bin Segregation Simulator */}
        <div className="card">
          <div className="section-header">
            <div>
              <h2 className="section-title">
                <Sparkles size={18} color="#0f766e" />
                6-Bin Source Segregation Challenge
              </h2>
              <p className="section-sub">
                Select a household item and drop it into Indore&apos;s 6-way bin system (or test Edge-AI Scan).
              </p>
            </div>
            <button className="btn btn-primary" onClick={handleAutoClassify}>
              <Sparkles size={15} />
              Edge-AI Scan
            </button>
          </div>

          <div className="item-pills">
            {SAMPLE_WASTE_ITEMS.map((item) => (
              <button
                key={item.id}
                className={`item-pill ${selectedItem.id === item.id ? 'selected' : ''}`}
                onClick={() => {
                  setSelectedItem(item);
                  setFeedback(null);
                }}
              >
                {item.name}
              </button>
            ))}
          </div>

          <div
            style={{
              padding: '12px 14px',
              borderRadius: '10px',
              background: 'var(--surface-muted)',
              marginBottom: '14px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '12px',
              flexWrap: 'wrap',
            }}
          >
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{selectedItem.name}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                {selectedItem.localContext}
              </div>
            </div>
            <span className="badge badge-med">+{selectedItem.coins} Coins</span>
          </div>

          <div className="bins-grid">
            {SIX_BINS.map((bin) => (
              <button
                key={bin.id}
                className="bin-card"
                onClick={() => handleDropIntoBin(bin.id)}
                style={{
                  background: bin.bgTint,
                  borderColor: bin.borderTint,
                  color: bin.color,
                }}
              >
                <div className="bin-name">{bin.name}</div>
                <div className="bin-hindi">{bin.hindiName}</div>
                <div className="bin-dest">→ {bin.destination}</div>
              </button>
            ))}
          </div>

          {feedback && (
            <div className={`feedback-banner ${feedback.ok ? 'success' : 'error'}`}>
              {feedback.ok ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
              <span>{feedback.message}</span>
            </div>
          )}
        </div>

        {/* Right: Leaderboard + Civic Rewards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="card">
            <div className="section-header" style={{ marginBottom: '10px' }}>
              <div>
                <h2 className="section-title">
                  <Trophy size={18} color="#d97706" />
                  Indore Ward Leaderboard
                </h2>
                <p className="section-sub">Live 6-bin compliance across IMC wards</p>
              </div>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Ward</th>
                    <th>Compliance</th>
                    <th>Trend</th>
                  </tr>
                </thead>
                <tbody>
                  {WARD_LEADERBOARD.map((w) => (
                    <tr key={w.wardNo}>
                      <td className="mono" style={{ fontWeight: 700 }}>
                        {w.rank}
                      </td>
                      <td>
                        <div style={{ fontWeight: 700 }}>{w.wardNo}</div>
                        <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                          {w.name}
                        </div>
                      </td>
                      <td className="mono" style={{ fontWeight: 700, color: 'var(--success)' }}>
                        {w.segregationScore}%
                      </td>
                      <td>
                        <span className="badge badge-low">{w.trend}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card">
            <div className="section-header" style={{ marginBottom: '12px' }}>
              <div>
                <h2 className="section-title">
                  <Gift size={18} color="#0f766e" />
                  Redeem Swachh Coins
                </h2>
                <p className="section-sub">Civic tax rebates, transit &amp; local MSME perks</p>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {REWARDS.map((r) => {
                const redeemed = redeemedIds.includes(r.id);
                return (
                  <div
                    key={r.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '10px 12px',
                      borderRadius: '10px',
                      border: '1px solid var(--border)',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.86rem' }}>{r.title}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        {r.partner} · {r.tag}
                      </div>
                    </div>
                    <button
                      className={`btn ${redeemed ? '' : 'btn-primary'}`}
                      disabled={redeemed}
                      onClick={() => handleRedeem(r.id, r.cost, r.title)}
                    >
                      {redeemed ? 'Claimed' : `${r.cost} Coins`}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
