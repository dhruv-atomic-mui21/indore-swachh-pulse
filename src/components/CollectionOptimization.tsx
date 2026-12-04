import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Fuel,
  MapPin,
  Navigation,
  RefreshCw,
  Route,
  Truck,
} from 'lucide-react';
import {
  INITIAL_SMART_BINS,
  TIPPER_VANS,
  type SmartBin,
} from '../data/indoreData';

export function CollectionOptimization() {
  const [bins, setBins] = useState<SmartBin[]>(INITIAL_SMART_BINS);
  const [aiOptimized, setAiOptimized] = useState<boolean>(true);
  const [selectedBinId, setSelectedBinId] = useState<string>('BIN-101');
  const [dispatchLog, setDispatchLog] = useState<string>(
    'SwachhPulse AI active: Skipping 2 low-fill bins (<35%) in Bhawarkuan & Sudama Nagar.'
  );

  const criticalBins = bins.filter((b) => b.fillLevel >= 80);
  const avgFill = Math.round(bins.reduce((acc, b) => acc + b.fillLevel, 0) / bins.length);

  const routeDistanceKm = aiOptimized ? 26.8 : 42.6;
  const fuelSavedPct = aiOptimized ? 37 : 0;
  const co2SavedKg = aiOptimized ? 18.4 : 0;

  const handleEmptyBin = (binId: string) => {
    setBins((prev) =>
      prev.map((b) =>
        b.id === binId
          ? { ...b, fillLevel: 12, contaminationRisk: 'Low', lastCollected: 'Just now' }
          : b
      )
    );
    setDispatchLog(`Tipper Van dispatched to ${binId} — Bin cleared and Bio-CNG batch logged.`);
  };

  const handleSimulateSpike = () => {
    setBins((prev) =>
      prev.map((b) =>
        b.id === 'BIN-112'
          ? { ...b, fillLevel: 89, contaminationRisk: 'High', lastCollected: 'Event surge' }
          : b
      )
    );
    setSelectedBinId('BIN-112');
    setDispatchLog('Alert: Fill spike (89%) detected at Ward 32 Bhawarkuan! Route recalculated.');
  };

  const handleReset = () => {
    setBins(INITIAL_SMART_BINS);
    setDispatchLog('Telemetry reset to live morning shift baseline.');
  };

  const selectedBin = bins.find((b) => b.id === selectedBinId) ?? bins[0];

  const getBinColor = (fill: number) => {
    if (fill >= 80) return '#dc2626';
    if (fill >= 50) return '#d97706';
    return '#15803d';
  };

  // Build SVG polyline points from bin IDs
  const getPolylinePoints = (stopIds: string[]) => {
    const coords = stopIds
      .map((id) => bins.find((b) => b.id === id))
      .filter((b): b is SmartBin => Boolean(b))
      .map((b) => `${b.x},${b.y}`);
    // End at Devguradia Bio-CNG Plant (540, 355)
    coords.push('540,355');
    return coords.join(' ');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Fleet KPIs */}
      <div className="kpi-grid" style={{ marginBottom: 0 }}>
        <div className="card kpi-card">
          <div className="kpi-label">
            <span>Active Route Distance</span>
            <Route size={16} color="#0f766e" />
          </div>
          <div className="kpi-value mono">{routeDistanceKm} km</div>
          <div className="kpi-delta">
            {aiOptimized ? '−15.8 km vs static fixed route' : 'Static fixed-schedule baseline'}
          </div>
        </div>

        <div className="card kpi-card">
          <div className="kpi-label">
            <span>Fuel / EV Energy Saved</span>
            <Fuel size={16} color="#15803d" />
          </div>
          <div className="kpi-value mono">{fuelSavedPct}%</div>
          <div className="kpi-delta">
            {aiOptimized ? `${co2SavedKg} kg CO₂ avoided this shift` : 'Enable AI routing to optimize'}
          </div>
        </div>

        <div className="card kpi-card">
          <div className="kpi-label">
            <span>Critical Bins (&ge;80%)</span>
            <AlertTriangle size={16} color={criticalBins.length > 0 ? '#dc2626' : '#15803d'} />
          </div>
          <div className="kpi-value mono">{criticalBins.length}</div>
          <div className="kpi-delta">Avg city smart-bin fill: {avgFill}%</div>
        </div>

        <div className="card kpi-card">
          <div className="kpi-label">
            <span>Tipper Vans Active</span>
            <Truck size={16} color="#1d4ed8" />
          </div>
          <div className="kpi-value mono">{TIPPER_VANS.length} / 2</div>
          <div className="kpi-delta">1 Bio-CNG + 1 EV Tipper on duty</div>
        </div>
      </div>

      <div className="two-col">
        {/* Left: Interactive Indore Corridor Map */}
        <div className="card">
          <div className="section-header">
            <div>
              <h2 className="section-title">
                <Navigation size={18} color="#0f766e" />
                Indore Smart-Bin &amp; Dynamic Route Map
              </h2>
              <p className="section-sub">
                Click any ward node to inspect fill telemetry or toggle AI dynamic routing.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                className={`btn ${aiOptimized ? 'btn-primary' : ''}`}
                onClick={() => setAiOptimized((v) => !v)}
              >
                <Route size={15} />
                {aiOptimized ? 'AI Route: ON' : 'Static Route: ON'}
              </button>
              <button className="btn" onClick={handleSimulateSpike}>
                Simulate Event Surge
              </button>
              <button className="btn" onClick={handleReset} title="Reset telemetry">
                <RefreshCw size={14} />
              </button>
            </div>
          </div>

          <div className="map-container">
            <svg viewBox="0 0 600 400" style={{ width: '100%', height: 'auto', display: 'block' }}>
              {/* Subtle city grid */}
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="600" height="400" fill="url(#grid)" />

              {/* AB Road / Ring Road schematic */}
              <path
                d="M 60 360 Q 250 260 520 75"
                fill="none"
                stroke="#cbd5e1"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <text x="365" y="135" fontSize="10" fill="#64748b" fontWeight="700">
                AB Road Corridor
              </text>

              {/* Tipper Van Routes */}
              {TIPPER_VANS.map((van, idx) => {
                const stops = aiOptimized ? van.optimizedStops : van.staticStops;
                const stroke = idx === 0 ? '#0f766e' : '#2563eb';
                return (
                  <polyline
                    key={van.id}
                    points={getPolylinePoints(stops)}
                    fill="none"
                    stroke={stroke}
                    strokeWidth={aiOptimized ? 3.5 : 2.5}
                    strokeDasharray={aiOptimized ? 'none' : '6 6'}
                    strokeLinejoin="round"
                    opacity={0.85}
                  />
                );
              })}

              {/* Devguradia Bio-CNG Plant Node */}
              <g transform="translate(540, 355)">
                <rect x="-46" y="-20" width="92" height="36" rx="8" fill="#0f766e" />
                <text
                  x="0"
                  y="-4"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="10"
                  fontWeight="700"
                >
                  Devguradia
                </text>
                <text x="0" y="9" textAnchor="middle" fill="#ccfbf1" fontSize="9">
                  Bio-CNG Hub
                </text>
              </g>

              {/* Smart Bin Nodes */}
              {bins.map((bin) => {
                const color = getBinColor(bin.fillLevel);
                const isSelected = bin.id === selectedBin.id;
                const skipped = aiOptimized && bin.fillLevel < 35;

                return (
                  <g
                    key={bin.id}
                    transform={`translate(${bin.x}, ${bin.y})`}
                    onClick={() => setSelectedBinId(bin.id)}
                    style={{ cursor: 'pointer' }}
                  >
                    {isSelected && (
                      <circle r="22" fill="none" stroke="#0f172a" strokeWidth="2" strokeDasharray="3 3" />
                    )}
                    <circle
                      r="16"
                      fill={color}
                      opacity={skipped ? 0.45 : 0.95}
                      stroke="#ffffff"
                      strokeWidth="2.5"
                    />
                    <text
                      y="4"
                      textAnchor="middle"
                      fill="#ffffff"
                      fontSize="10"
                      fontWeight="800"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {bin.fillLevel}%
                    </text>
                    <text
                      y="29"
                      textAnchor="middle"
                      fill="#0f172a"
                      fontSize="10"
                      fontWeight="700"
                    >
                      {bin.ward}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div
            style={{
              marginTop: '12px',
              padding: '10px 14px',
              borderRadius: '8px',
              background: 'var(--surface-muted)',
              fontSize: '0.82rem',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <CheckCircle2 size={16} color="#0f766e" />
            <span>{dispatchLog}</span>
          </div>
        </div>

        {/* Right: Selected Bin Inspector + Fleet Table */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="card">
            <div className="section-header" style={{ marginBottom: '12px' }}>
              <div>
                <h2 className="section-title">
                  <MapPin size={18} color="#0f766e" />
                  {selectedBin.ward} · {selectedBin.location}
                </h2>
                <p className="section-sub">
                  Sensor ID: <span className="mono">{selectedBin.id}</span> · Last cleared:{' '}
                  {selectedBin.lastCollected}
                </p>
              </div>
              <button
                className="btn btn-primary"
                onClick={() => handleEmptyBin(selectedBin.id)}
                disabled={selectedBin.fillLevel <= 15}
              >
                <Truck size={15} />
                Dispatch Tipper
              </button>
            </div>

            <div style={{ marginBottom: '12px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  marginBottom: '6px',
                }}
              >
                <span>Ultrasonic Fill Level</span>
                <span className="mono">{selectedBin.fillLevel}%</span>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{
                    width: `${selectedBin.fillLevel}%`,
                    background: getBinColor(selectedBin.fillLevel),
                  }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', fontSize: '0.82rem' }}>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Dominant Stream: </span>
                <strong>{selectedBin.dominantStream}</strong>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Contamination Risk: </span>
                <span
                  className={`badge ${
                    selectedBin.contaminationRisk === 'High'
                      ? 'badge-high'
                      : selectedBin.contaminationRisk === 'Medium'
                      ? 'badge-med'
                      : 'badge-low'
                  }`}
                >
                  {selectedBin.contaminationRisk}
                </span>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="section-header" style={{ marginBottom: '10px' }}>
              <div>
                <h2 className="section-title">
                  <Truck size={18} color="#1d4ed8" />
                  Swachh Tipper Fleet
                </h2>
                <p className="section-sub">Real-time route assignment &amp; load</p>
              </div>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Vehicle</th>
                    <th>Stops</th>
                    <th>Load</th>
                  </tr>
                </thead>
                <tbody>
                  {TIPPER_VANS.map((van) => {
                    const stops = aiOptimized ? van.optimizedStops : van.staticStops;
                    return (
                      <tr key={van.id}>
                        <td>
                          <div style={{ fontWeight: 700 }} className="mono">
                            {van.plate}
                          </div>
                          <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                            {van.type} · {van.driver}
                          </div>
                        </td>
                        <td className="mono" style={{ fontSize: '0.78rem' }}>
                          {stops.join(' → ')}
                        </td>
                        <td className="mono" style={{ fontWeight: 700 }}>
                          {van.capacityUsed}%
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
