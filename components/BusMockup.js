// A cleaned-up, pixel-sharp rendering of the Bus Management Power App dashboard.
// Every size is in `em`, and the base font scales with the card width, so the
// whole screen shrinks like an image while the text stays crisp.

const nav = [
  ['Dashboard', '#60a5fa'],
  ['Booking', '#f472b6'],
  ['Settings', '#a78bfa'],
  ['Report', '#38bdf8'],
  ['Schedule', '#34d399'],
  ['Customers', '#fbbf24'],
  ['Help & Support', '#fb923c'],
  ['Bus Management', '#e5e7eb'],
];

const kpis = [
  { label: "Today's Booking", value: '3,568', delta: '+5%', tone: 'red' },
  { label: 'Successful Departure', value: '142/200', delta: '+2%', tone: 'dark' },
  { label: 'Total Earnings', value: '$512,500', delta: '+7%', tone: 'blue' },
];

const operators = [
  ['Bareilly Paribahan', 'BP', 'LP → BP'],
  ['Lucknow Paribahan', 'LP', 'BP → KCT'],
  ['Delhi Travels', 'DT', 'JA → DL'],
  ['Agra Lines', 'AG', 'DL → AG'],
];

const bookings = [
  ['LKO → ACT', '12/04/2025', 'A1–A2', 'Pending'],
  ['KNP → BLR', '18/08/2025', 'A4–A5', 'Completed'],
  ['DEL → MUM', '02/10/2025', 'B1–B2', 'Pending'],
];

const week = [
  ['Sun', 11],
  ['Mon', 12],
  ['Tue', 13],
  ['Wed', 14],
  ['Thu', 15],
  ['Fri', 16],
  ['Sat', 17],
];

function BusIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 17V6a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v11" />
      <path d="M5 11h14M5 17h14" />
      <circle cx="8" cy="19" r="1.6" />
      <circle cx="16" cy="19" r="1.6" />
    </svg>
  );
}

export default function BusMockup() {
  return (
    <div className="bus-wrap" role="img" aria-label="Bus Management app dashboard: booking, departure and earnings totals, operators, route map, weekly activity with upcoming trips, and a booking list">
      <div className="bus" aria-hidden="true">
        <aside className="bus-side">
          <div className="bus-logo">
            <span className="bus-logo-icon">
              <BusIcon />
            </span>
            Bus Management
          </div>
          {nav.map(([label, color], i) => (
            <div key={label} className={i === 0 ? 'bus-nav active' : 'bus-nav'}>
              <i style={{ background: color }} />
              {label}
            </div>
          ))}
        </aside>

        <div className="bus-main">
          <div className="bus-col">
            <div className="bus-top">
              <b>Good morning!</b>
              <span className="bus-search">Search…</span>
            </div>

            <div className="bus-kpis">
              {kpis.map((k) => (
                <div key={k.label} className={`bus-kpi ${k.tone}`}>
                  <small>{k.label}</small>
                  <b>{k.value}</b>
                  <span>{k.delta} this week</span>
                </div>
              ))}
            </div>

            <div className="bus-mid">
              <div className="bus-card">
                <div className="bus-card-head">
                  <b>Operators</b>
                  <span className="bus-chip">12 active buses</span>
                </div>
                {operators.map(([name, code, route], i) => (
                  <div key={name} className={i === 0 ? 'bus-op sel' : 'bus-op'}>
                    <span className="bus-code">{code}</span>
                    <span>{name}</span>
                    <em>{route}</em>
                  </div>
                ))}
              </div>
              <div className="bus-card bus-map">
                <svg viewBox="0 0 200 120" preserveAspectRatio="xMidYMid slice">
                  <rect width="200" height="120" fill="#dbeafe" />
                  <path d="M0 80 C40 60 60 95 100 75 S160 40 200 55 V120 H0Z" fill="#bbf7d0" />
                  <path d="M0 30 C30 20 70 40 110 25 S170 10 200 20" fill="none" stroke="#bfdbfe" strokeWidth="6" />
                  <path d="M30 90 C60 70 80 55 110 60 S150 40 175 30" fill="none" stroke="#2563eb" strokeWidth="2.5" strokeDasharray="5 4" />
                  {[
                    [30, 90],
                    [110, 60],
                    [175, 30],
                  ].map(([x, y]) => (
                    <g key={x}>
                      <circle cx={x} cy={y} r="6" fill="#fff" />
                      <circle cx={x} cy={y} r="3.5" fill="#dc2626" />
                    </g>
                  ))}
                </svg>
                <span className="bus-map-label">Live routes</span>
              </div>
            </div>

            <div className="bus-card">
              <div className="bus-card-head">
                <b>All bookings</b>
                <span className="bus-link">View all</span>
              </div>
              {bookings.map(([route, date, seats, status]) => (
                <div key={route} className="bus-row">
                  <span className="bus-avatar">AA</span>
                  <span>Amir A.</span>
                  <span>{route}</span>
                  <span>{date}</span>
                  <span>{seats}</span>
                  <span className={status === 'Completed' ? 'bus-status done' : 'bus-status'}>{status}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bus-card bus-activity">
            <div className="bus-card-head">
              <b>Activity</b>
              <span className="bus-add">+ Add bus</span>
            </div>
            <small className="bus-date">October 15, 2025</small>
            <div className="bus-week">
              {week.map(([d, n]) => (
                <div key={d} className={n === 15 ? 'today' : undefined}>
                  <small>{d}</small>
                  <b>{n}</b>
                </div>
              ))}
            </div>
            <div className="bus-trip gold">
              <span className="bus-tag next">Next</span>
              <b>Delhi Express</b>
              <small>Lucknow → Delhi</small>
              <em>07:00 AM</em>
            </div>
            <div className="bus-trip silver">
              <span className="bus-tag later">Later</span>
              <b>Mumbai Express</b>
              <small>Lucknow → Delhi</small>
              <em>08:00 AM</em>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
