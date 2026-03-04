import { useState } from "react";

const NAV_ITEMS = [
  { id: "dashboard", label: "OVERVIEW", icon: "☩" },
  { id: "booking", label: "BOOKING", icon: "◈" },
  { id: "promotion", label: "PROMOTION", icon: "▲" },
  { id: "pr", label: "PR", icon: "◎" },
  { id: "corporate", label: "CORPORATE", icon: "⬡" },
  { id: "roster", label: "TEAM", icon: "✦" },
];

const BOOKINGS = [
  { id: 1, venue: "Rolling Loud Miami", date: "Jul 18", status: "CONFIRMED", fee: "$42,000", contact: "Tyler Rosen", type: "Festival" },
  { id: 2, venue: "Elsewhere Brooklyn", date: "Apr 5", status: "PENDING", fee: "$8,500", contact: "Nia Woods", type: "Headline" },
  { id: 3, venue: "Governors Ball NYC", date: "Jun 7", status: "NEGOTIATING", fee: "$28,000", contact: "Marcus Lee", type: "Festival" },
  { id: 4, venue: "The Novo LA", date: "May 22", status: "CONFIRMED", fee: "$15,000", contact: "Jade Kim", type: "Headline" },
  { id: 5, venue: "III Points Miami", date: "Oct 11", status: "HOLD", fee: "$19,000", contact: "Sam Ortega", type: "Festival" },
];

const PR_ITEMS = [
  { id: 1, outlet: "XXL Magazine", type: "Feature", status: "IN PROGRESS", deadline: "Mar 20", contact: "Devon Price" },
  { id: 2, outlet: "Pitchfork", type: "Album Review", status: "SUBMITTED", deadline: "Apr 1", contact: "Anna Rocha" },
  { id: 3, outlet: "Complex", type: "Interview", status: "SCHEDULED", deadline: "Mar 28", contact: "Jess Ford" },
  { id: 4, outlet: "Lyrical Lemonade", type: "Visual", status: "CONFIRMED", deadline: "Apr 15", contact: "Cole B." },
  { id: 5, outlet: "Pigeons & Planes", type: "Premiere", status: "PENDING", deadline: "Mar 31", contact: "Remy Shah" },
];

const COLLABS = [
  { id: 1, brand: "Adidas", type: "Apparel", value: "$120,000", status: "ACTIVE", rep: "Dana Mills", expires: "Dec 2025" },
  { id: 2, brand: "Spotify", type: "Campaign", value: "$45,000", status: "ACTIVE", rep: "Chris Nova", expires: "Jun 2025" },
  { id: 3, brand: "Vans", type: "Co-Design", value: "$85,000", status: "NEGOTIATING", rep: "Leila Torres", expires: "TBD" },
  { id: 4, brand: "Monster Energy", type: "Sponsorship", value: "$30,000", status: "EXPIRED", rep: "Brett Haas", expires: "Jan 2025" },
];

const PROMO_TASKS = [
  { id: 1, task: "Single rollout — 'GRAVE EYES'", platform: "All Platforms", due: "Mar 10", status: "DONE", owner: "Promo Lead" },
  { id: 2, task: "TikTok campaign brief", platform: "TikTok", due: "Mar 15", status: "IN PROGRESS", owner: "Social" },
  { id: 3, task: "Spotify editorial pitch", platform: "Spotify", due: "Mar 18", status: "PENDING", owner: "DSP Team" },
  { id: 4, task: "Album art asset delivery", platform: "Internal", due: "Mar 22", status: "PENDING", owner: "Creative" },
  { id: 5, task: "YouTube premiere setup", platform: "YouTube", due: "Apr 1", status: "PENDING", owner: "Video" },
  { id: 6, task: "Press photos — spring shoot", platform: "Print + Digital", due: "Apr 5", status: "IN PROGRESS", owner: "Photo" },
];

const TEAM = [
  { name: "Wifi", role: "ARTIST", dept: "Talent", status: "ACTIVE", contact: "mgmt@wifisfuneral.com" },
  { name: "Damien Cross", role: "MANAGER", dept: "Management", status: "ACTIVE", contact: "d@fh.mgmt" },
  { name: "Raven Ellis", role: "BOOKING AGENT", dept: "Booking", status: "ACTIVE", contact: "r@fh.mgmt" },
  { name: "Priya Nair", role: "PR DIRECTOR", dept: "PR", status: "ACTIVE", contact: "p@fh.mgmt" },
  { name: "Jordan Voss", role: "CREATIVE DIR.", dept: "Creative", status: "ACTIVE", contact: "j@fh.mgmt" },
  { name: "Sofia Reyes", role: "BRAND PARTNER.", dept: "Corporate", status: "ACTIVE", contact: "s@fh.mgmt" },
  { name: "Malik Greene", role: "SOCIAL MEDIA", dept: "Promo", status: "ACTIVE", contact: "m@fh.mgmt" },
  { name: "Tess Owens", role: "TOUR MANAGER", dept: "Booking", status: "ON TOUR", contact: "t@fh.mgmt" },
];

const STATUS_COLORS = {
  "CONFIRMED": "#39ff14",
  "PENDING": "#ffcc00",
  "NEGOTIATING": "#ff6b35",
  "HOLD": "#888",
  "IN PROGRESS": "#ffcc00",
  "SUBMITTED": "#39ff14",
  "SCHEDULED": "#00cfff",
  "ACTIVE": "#39ff14",
  "EXPIRED": "#555",
  "DONE": "#39ff14",
  "ON TOUR": "#ff6b35",
};

const Tag = ({ status }) => (
  <span style={{
    background: `${STATUS_COLORS[status] || "#888"}18`,
    color: STATUS_COLORS[status] || "#888",
    border: `1px solid ${STATUS_COLORS[status] || "#888"}55`,
    padding: "2px 10px",
    fontSize: "10px",
    fontFamily: "'Space Mono', monospace",
    letterSpacing: "0.1em",
    borderRadius: "2px",
    whiteSpace: "nowrap",
  }}>{status}</span>
);

const StatCard = ({ label, value, sub, accent }) => (
  <div style={{
    background: "#0a0a0a",
    border: "1px solid #1e1e1e",
    padding: "24px",
    position: "relative",
    overflow: "hidden",
  }}>
    <div style={{
      position: "absolute", top: 0, left: 0, width: "3px", height: "100%",
      background: accent || "#39ff14",
    }} />
    <div style={{ fontSize: "11px", color: "#555", letterSpacing: "0.2em", fontFamily: "'Space Mono', monospace", marginBottom: "12px" }}>{label}</div>
    <div style={{ fontSize: "28px", fontFamily: "'Bebas Neue', sans-serif", color: "#f0f0f0", letterSpacing: "0.05em", lineHeight: 1 }}>{value}</div>
    {sub && <div style={{ fontSize: "11px", color: "#555", marginTop: "8px", fontFamily: "'Space Mono', monospace" }}>{sub}</div>}
  </div>
);

const SectionHeader = ({ title, sub }) => (
  <div style={{ marginBottom: "24px" }}>
    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
      <div style={{ width: "24px", height: "1px", background: "#39ff14" }} />
      <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "22px", color: "#f0f0f0", letterSpacing: "0.15em", margin: 0 }}>{title}</h2>
    </div>
    {sub && <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", color: "#444", marginTop: "6px", marginLeft: "36px" }}>{sub}</p>}
  </div>
);

const Table = ({ cols, rows, renderRow }) => (
  <div style={{ overflowX: "auto" }}>
    <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr>
          {cols.map(c => (
            <th key={c} style={{
              textAlign: "left", padding: "10px 16px",
              fontFamily: "'Space Mono', monospace", fontSize: "10px",
              color: "#444", letterSpacing: "0.2em",
              borderBottom: "1px solid #1a1a1a",
              background: "#080808",
            }}>{c}</th>
          ))}
        </tr>
      </thead>
      <tbody>{rows.map((row, i) => renderRow(row, i))}</tbody>
    </table>
  </div>
);

const TR = ({ cells, i }) => (
  <tr style={{ borderBottom: "1px solid #111", background: i % 2 === 0 ? "#0a0a0a" : "#080808" }}>
    {cells.map((cell, j) => (
      <td key={j} style={{ padding: "14px 16px", fontFamily: "'Space Mono', monospace", fontSize: "11px", color: "#aaa" }}>{cell}</td>
    ))}
  </tr>
);

// ── PAGES ──────────────────────────────────────────────────────────────────

function Dashboard() {
  return (
    <div>
      <SectionHeader title="COMMAND CENTER" sub="// Real-time pulse on all active operations" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1px", marginBottom: "32px", background: "#111" }}>
        <StatCard label="CONFIRMED SHOWS" value="8" sub="↑ 2 this month" accent="#39ff14" />
        <StatCard label="TOTAL BOOKING VALUE" value="$241K" sub="2025 YTD" accent="#00cfff" />
        <StatCard label="ACTIVE BRAND DEALS" value="3" sub="$245K secured" accent="#ff6b35" />
        <StatCard label="PENDING PR PLACEMENTS" value="5" sub="3 major outlets" accent="#ffcc00" />
        <StatCard label="PROMO TASKS OPEN" value="4" sub="2 due this week" accent="#ff3366" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
        <div style={{ background: "#0a0a0a", border: "1px solid #1a1a1a", padding: "20px" }}>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.15em", color: "#f0f0f0", marginBottom: "16px", fontSize: "15px" }}>UPCOMING SHOWS</div>
          {BOOKINGS.filter(b => b.status !== "EXPIRED").slice(0, 4).map(b => (
            <div key={b.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #111" }}>
              <div>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: "#ddd" }}>{b.venue}</div>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: "#444", marginTop: "2px" }}>{b.date} · {b.type}</div>
              </div>
              <Tag status={b.status} />
            </div>
          ))}
        </div>

        <div style={{ background: "#0a0a0a", border: "1px solid #1a1a1a", padding: "20px" }}>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.15em", color: "#f0f0f0", marginBottom: "16px", fontSize: "15px" }}>ACTIVE PRIORITIES</div>
          {[
            { label: "Press rollout — Pitchfork review", urgency: "HIGH", dept: "PR" },
            { label: "Governors Ball contract review", urgency: "HIGH", dept: "BOOKING" },
            { label: "Vans collab deck submission", urgency: "MED", dept: "CORPORATE" },
            { label: "TikTok campaign brief approval", urgency: "MED", dept: "PROMO" },
            { label: "Spring press photo shoot", urgency: "LOW", dept: "CREATIVE" },
          ].map((p, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #111" }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", color: "#bbb" }}>{p.label}</div>
              <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "9px", color: "#444" }}>{p.dept}</span>
                <span style={{
                  width: "6px", height: "6px", borderRadius: "50%",
                  background: p.urgency === "HIGH" ? "#ff3366" : p.urgency === "MED" ? "#ffcc00" : "#555",
                  display: "inline-block",
                }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Booking() {
  const [filter, setFilter] = useState("ALL");
  const statuses = ["ALL", "CONFIRMED", "PENDING", "NEGOTIATING", "HOLD"];
  const filtered = filter === "ALL" ? BOOKINGS : BOOKINGS.filter(b => b.status === filter);

  return (
    <div>
      <SectionHeader title="BOOKING" sub="// Show management, fee tracking, and venue contacts" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1px", marginBottom: "28px", background: "#111" }}>
        <StatCard label="CONFIRMED" value={BOOKINGS.filter(b => b.status === "CONFIRMED").length} accent="#39ff14" />
        <StatCard label="PENDING / NEGOTIATING" value={BOOKINGS.filter(b => ["PENDING","NEGOTIATING"].includes(b.status)).length} accent="#ffcc00" />
        <StatCard label="TOTAL POTENTIAL VALUE" value={"$" + (BOOKINGS.reduce((a, b) => a + parseInt(b.fee.replace(/[$,]/g,"")), 0)/1000).toFixed(0) + "K"} accent="#00cfff" />
        <StatCard label="SHOWS THIS YEAR" value={BOOKINGS.length} accent="#ff6b35" />
      </div>
      <div style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
        {statuses.map(s => (
          <button key={s} onClick={() => setFilter(s)} style={{
            background: filter === s ? "#39ff14" : "transparent",
            color: filter === s ? "#000" : "#555",
            border: `1px solid ${filter === s ? "#39ff14" : "#222"}`,
            padding: "6px 14px",
            fontFamily: "'Space Mono', monospace",
            fontSize: "10px",
            letterSpacing: "0.1em",
            cursor: "pointer",
          }}>{s}</button>
        ))}
      </div>
      <div style={{ border: "1px solid #1a1a1a" }}>
        <Table
          cols={["VENUE", "DATE", "TYPE", "FEE", "CONTACT", "STATUS"]}
          rows={filtered}
          renderRow={(b, i) => (
            <TR key={b.id} i={i} cells={[
              <span style={{ color: "#f0f0f0" }}>{b.venue}</span>,
              b.date, b.type,
              <span style={{ color: "#39ff14" }}>{b.fee}</span>,
              b.contact,
              <Tag status={b.status} />
            ]} />
          )}
        />
      </div>
    </div>
  );
}

function Promotion() {
  return (
    <div>
      <SectionHeader title="PROMOTION" sub="// Campaign management across all digital platforms" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1px", marginBottom: "28px", background: "#111" }}>
        <StatCard label="ACTIVE CAMPAIGNS" value="3" accent="#ff6b35" />
        <StatCard label="TASKS COMPLETE" value={PROMO_TASKS.filter(t=>t.status==="DONE").length + "/" + PROMO_TASKS.length} accent="#39ff14" />
        <StatCard label="NEXT DEADLINE" value="MAR 15" sub="TikTok campaign brief" accent="#ffcc00" />
      </div>
      <div style={{ background: "#0a0a0a", border: "1px solid #1a1a1a", padding: "20px", marginBottom: "24px" }}>
        <div style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.15em", color: "#f0f0f0", marginBottom: "16px", fontSize: "15px" }}>CURRENT ROLLOUT — <span style={{ color: "#39ff14" }}>GRAVE EYES</span></div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px" }}>
          {[
            { platform: "SPOTIFY", status: "LIVE", streams: "1.2M", change: "+18%" },
            { platform: "APPLE MUSIC", status: "LIVE", streams: "440K", change: "+12%" },
            { platform: "YOUTUBE", status: "LIVE", streams: "890K", change: "+31%" },
            { platform: "TIKTOK", status: "IN PROGRESS", streams: "2.4M", change: "+55%" },
          ].map(p => (
            <div key={p.platform} style={{ background: "#0e0e0e", border: "1px solid #1a1a1a", padding: "16px" }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: "#555", marginBottom: "6px" }}>{p.platform}</div>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "20px", color: "#f0f0f0" }}>{p.streams}</div>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: "#39ff14", marginTop: "4px" }}>{p.change} 7D</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ border: "1px solid #1a1a1a" }}>
        <Table
          cols={["TASK", "PLATFORM", "OWNER", "DUE", "STATUS"]}
          rows={PROMO_TASKS}
          renderRow={(t, i) => (
            <TR key={t.id} i={i} cells={[
              <span style={{ color: "#ddd" }}>{t.task}</span>,
              t.platform, t.owner, t.due, <Tag status={t.status} />
            ]} />
          )}
        />
      </div>
    </div>
  );
}

function PR() {
  return (
    <div>
      <SectionHeader title="PUBLIC RELATIONS" sub="// Press placements, media coverage, and narrative control" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1px", marginBottom: "28px", background: "#111" }}>
        <StatCard label="ACTIVE PLACEMENTS" value={PR_ITEMS.filter(p=>p.status!=="EXPIRED").length} accent="#00cfff" />
        <StatCard label="CONFIRMED" value={PR_ITEMS.filter(p=>["CONFIRMED","SCHEDULED"].includes(p.status)).length} accent="#39ff14" />
        <StatCard label="SUBMITTED / REVIEW" value={PR_ITEMS.filter(p=>p.status==="SUBMITTED").length} accent="#ffcc00" />
        <StatCard label="PENDING RESPONSE" value={PR_ITEMS.filter(p=>p.status==="PENDING").length} accent="#ff3366" />
      </div>
      <div style={{ border: "1px solid #1a1a1a", marginBottom: "24px" }}>
        <Table
          cols={["OUTLET", "TYPE", "CONTACT", "DEADLINE", "STATUS"]}
          rows={PR_ITEMS}
          renderRow={(p, i) => (
            <TR key={p.id} i={i} cells={[
              <span style={{ color: "#f0f0f0" }}>{p.outlet}</span>,
              p.type, p.contact, p.deadline, <Tag status={p.status} />
            ]} />
          )}
        />
      </div>
      <div style={{ background: "#0a0a0a", border: "1px solid #1a1a1a", padding: "20px" }}>
        <div style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.15em", color: "#f0f0f0", marginBottom: "16px", fontSize: "15px" }}>NARRATIVE PILLARS</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
          {[
            { title: "Album Cycle", body: "Position new project as artistic evolution — grief, growth, duality. Lead with personal narrative." },
            { title: "Cultural Impact", body: "Emphasize catalog depth & influence on current gen. Source data from Spotify wrapped, citation in press." },
            { title: "Live Energy", body: "Reinforce reputation as one of the most visceral live acts in the space. Use fan footage, reviews." },
            { title: "Brand Authenticity", body: "All partnerships must align with Wifi's aesthetic. No forced placements. Quality over volume." },
          ].map(n => (
            <div key={n.title} style={{ borderLeft: "2px solid #39ff14", paddingLeft: "14px" }}>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "14px", letterSpacing: "0.1em", color: "#f0f0f0", marginBottom: "4px" }}>{n.title}</div>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: "#555", lineHeight: "1.6" }}>{n.body}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Corporate() {
  return (
    <div>
      <SectionHeader title="CORPORATE COLLABORATIONS" sub="// Brand deals, partnerships, and licensing" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1px", marginBottom: "28px", background: "#111" }}>
        <StatCard label="ACTIVE DEALS" value={COLLABS.filter(c=>c.status==="ACTIVE").length} accent="#ff6b35" />
        <StatCard label="ACTIVE DEAL VALUE" value={"$" + (COLLABS.filter(c=>c.status==="ACTIVE").reduce((a,c)=>a+parseInt(c.value.replace(/[$,]/g,"")),0)/1000).toFixed(0)+"K"} accent="#39ff14" />
        <StatCard label="IN NEGOTIATION" value={COLLABS.filter(c=>c.status==="NEGOTIATING").length} accent="#ffcc00" />
        <StatCard label="RENEWALS DUE" value="1" sub="Spotify — Jun 2025" accent="#ff3366" />
      </div>
      <div style={{ border: "1px solid #1a1a1a", marginBottom: "24px" }}>
        <Table
          cols={["BRAND", "TYPE", "DEAL VALUE", "REP", "EXPIRES", "STATUS"]}
          rows={COLLABS}
          renderRow={(c, i) => (
            <TR key={c.id} i={i} cells={[
              <span style={{ color: "#f0f0f0" }}>{c.brand}</span>,
              c.type,
              <span style={{ color: c.status === "EXPIRED" ? "#444" : "#39ff14" }}>{c.value}</span>,
              c.rep, c.expires, <Tag status={c.status} />
            ]} />
          )}
        />
      </div>
      <div style={{ background: "#0a0a0a", border: "1px solid #1a1a1a", padding: "20px" }}>
        <div style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.15em", color: "#f0f0f0", marginBottom: "16px", fontSize: "15px" }}>PARTNERSHIP CRITERIA</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px" }}>
          {[
            { icon: "◈", label: "BRAND ALIGNMENT", desc: "Must fit Wifi's aesthetic and audience — streetwear, culture, music-adjacent" },
            { icon: "▲", label: "CREATIVE CONTROL", desc: "Artist retains right to review and approve all final creative output" },
            { icon: "✦", label: "AUDIENCE FIT", desc: "18–34 demo, primarily urban, culturally aware. No misaligned demographics" },
            { icon: "☩", label: "EXCLUSIVITY CLAUSES", desc: "Review all exclusivity terms carefully. Avoid category conflicts" },
            { icon: "◎", label: "AUTHENTICITY GATE", desc: "No brands that contradict messaging around mental health, community, art" },
            { icon: "⬡", label: "MINIMUM DEAL SIZE", desc: "Base engagement floor: $25,000. Evaluate on case-by-case for equity plays" },
          ].map(c => (
            <div key={c.label} style={{ background: "#0e0e0e", border: "1px solid #1a1a1a", padding: "16px" }}>
              <div style={{ display: "flex", gap: "8px", alignItems: "center", marginBottom: "8px" }}>
                <span style={{ color: "#39ff14", fontSize: "14px" }}>{c.icon}</span>
                <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "13px", letterSpacing: "0.1em", color: "#ddd" }}>{c.label}</span>
              </div>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: "#555", lineHeight: "1.6" }}>{c.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Team() {
  return (
    <div>
      <SectionHeader title="TEAM ROSTER" sub="// Management structure and internal contacts" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1px", background: "#111", marginBottom: "28px" }}>
        {TEAM.map((m, i) => (
          <div key={i} style={{
            background: "#0a0a0a",
            padding: "20px 24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}>
            <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
              <div style={{
                width: "38px", height: "38px",
                background: "#111",
                border: "1px solid #222",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "16px",
                color: "#39ff14",
              }}>{m.name.split(" ").map(n=>n[0]).join("")}</div>
              <div>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.1em", color: "#f0f0f0", fontSize: "15px" }}>{m.name}</div>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: "#555", marginTop: "2px" }}>{m.role} · {m.dept}</div>
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <Tag status={m.status} />
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "9px", color: "#333", marginTop: "6px" }}>{m.contact}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const PAGES = { dashboard: Dashboard, booking: Booking, promotion: Promotion, pr: PR, corporate: Corporate, roster: Team };

export default function FuneralHome() {
  const [active, setActive] = useState("dashboard");
  const Page = PAGES[active];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Space+Mono:wght@400;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #060606; }
        ::-webkit-scrollbar { width: 4px; } 
        ::-webkit-scrollbar-track { background: #080808; }
        ::-webkit-scrollbar-thumb { background: #1e1e1e; }
      `}</style>
      <div style={{ display: "flex", minHeight: "100vh", background: "#060606", fontFamily: "'Space Mono', monospace" }}>
        {/* SIDEBAR */}
        <div style={{
          width: "220px",
          minWidth: "220px",
          background: "#060606",
          borderRight: "1px solid #111",
          display: "flex",
          flexDirection: "column",
          position: "sticky",
          top: 0,
          height: "100vh",
        }}>
          {/* LOGO */}
          <div style={{ padding: "28px 24px 24px", borderBottom: "1px solid #111" }}>
            <div style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "20px",
              letterSpacing: "0.2em",
              color: "#f0f0f0",
              lineHeight: 1,
            }}>FUNERAL</div>
            <div style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "20px",
              letterSpacing: "0.2em",
              color: "#39ff14",
              lineHeight: 1,
            }}>HOME</div>
            <div style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "9px",
              color: "#333",
              marginTop: "8px",
              letterSpacing: "0.15em",
            }}>WIFISFUNERAL MGMT</div>
          </div>

          {/* NAV */}
          <nav style={{ flex: 1, padding: "16px 0" }}>
            {NAV_ITEMS.map(item => (
              <button key={item.id} onClick={() => setActive(item.id)} style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                width: "100%",
                padding: "13px 24px",
                background: active === item.id ? "#0e0e0e" : "transparent",
                border: "none",
                borderLeft: active === item.id ? "2px solid #39ff14" : "2px solid transparent",
                cursor: "pointer",
                color: active === item.id ? "#f0f0f0" : "#444",
                fontFamily: "'Space Mono', monospace",
                fontSize: "11px",
                letterSpacing: "0.15em",
                textAlign: "left",
                transition: "all 0.15s",
              }}>
                <span style={{ fontSize: "13px", color: active === item.id ? "#39ff14" : "#333" }}>{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>

          {/* FOOTER */}
          <div style={{ padding: "20px 24px", borderTop: "1px solid #111" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#39ff14", boxShadow: "0 0 6px #39ff14" }} />
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "9px", color: "#333" }}>SYSTEM ACTIVE</span>
            </div>
          </div>
        </div>

        {/* MAIN */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {/* TOP BAR */}
          <div style={{
            padding: "18px 32px",
            borderBottom: "1px solid #111",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: "#060606",
            position: "sticky",
            top: 0,
            zIndex: 10,
          }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: "#333", letterSpacing: "0.1em" }}>
              FUNERAL HOME // {NAV_ITEMS.find(n=>n.id===active)?.label}
            </div>
            <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "9px", color: "#2a2a2a", letterSpacing: "0.15em" }}>
                MAR 03, 2026
              </div>
              <div style={{
                width: "30px", height: "30px", border: "1px solid #1e1e1e",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "'Bebas Neue', sans-serif", fontSize: "13px", color: "#39ff14",
              }}>W</div>
            </div>
          </div>

          {/* CONTENT */}
          <div style={{ flex: 1, padding: "32px", overflowY: "auto" }}>
            <Page />
          </div>
        </div>
      </div>
    </>
  );
}
