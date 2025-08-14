import React, { useMemo, useState } from "react";

// --- Utils ---
let uid = 0;
const newId = () => `${Date.now()}_${uid++}`;

// Grilla 10x10 con cajas grandes y centro centrado
const GRID_SLOTS = {
  b1: { row: 1, col: 3, rowSpan: 2, colSpan: 3 },
  b2: { row: 1, col: 6, rowSpan: 2, colSpan: 3 },
  b3: { row: 3, col: 1, rowSpan: 2, colSpan: 3 },
  b4: { row: 3, col: 8, rowSpan: 2, colSpan: 3 },
  b5: { row: 5, col: 1, rowSpan: 2, colSpan: 3 },
  center: { row: 4, col: 4, rowSpan: 4, colSpan: 4 },
  b6: { row: 5, col: 8, rowSpan: 2, colSpan: 3 },
  b7: { row: 7, col: 1, rowSpan: 2, colSpan: 3 },
  b8: { row: 7, col: 8, rowSpan: 2, colSpan: 3 },
  b9: { row: 9, col: 3, rowSpan: 2, colSpan: 3 },
  b10: { row: 9, col: 6, rowSpan: 2, colSpan: 3 },
};

const COLORS = ["#2563eb", "#16a34a", "#dc2626", "#f59e0b", "#7c3aed"];
const LABELS = {
  b1: "Caja 1", b2: "Caja 2", b3: "Caja 3", b4: "Caja 4", b5: "Caja 5",
  center: "CENTRO", b6: "Caja 6", b7: "Caja 7", b8: "Caja 8", b9: "Caja 9", b10: "Caja 10",
};

export default function MackinderApp() {
  const [chips, setChips] = useState(() =>
    Array.from({ length: 12 }).map(() => ({ id: newId(), box: "center", color: COLORS[1] }))
  );
  const [selectedColor, setSelectedColor] = useState(COLORS[1]);
  const [a, setA] = useState(2);
  const [b, setB] = useState(3);

  const counts = useMemo(() => {
    const map = Object.fromEntries(Object.keys(GRID_SLOTS).map(k => [k, 0]));
    for (const c of chips) map[c.box] = (map[c.box] || 0) + 1;
    return map;
  }, [chips]);

  const total = chips.length;

  function onDragStart(e, id) {
    e.dataTransfer.setData("text/plain", id);
    e.dataTransfer.effectAllowed = "move";
  }

  function onDrop(boxId, e) {
    e.preventDefault();
    const id = e.dataTransfer.getData("text/plain");
    if (!id) return;
    setChips(prev => prev.map(c => (c.id === id ? { ...c, box: boxId } : c)));
  }

  function onAdd(n = 1) {
    setChips(prev => [
      ...prev,
      ...Array.from({ length: n }).map(() => ({ id: newId(), box: "center", color: selectedColor })),
    ]);
  }

  function onClear() { setChips([]); }
  function resetToCenter() { setChips(prev => prev.map(c => ({ ...c, box: "center" }))); }

  function presetMultiplicacion() {
    const smallIds = Object.keys(GRID_SLOTS).filter(k => k !== "center");
    const chosen = smallIds.slice(0, Math.max(0, Math.min(a, smallIds.length)));
    const newChips = [];
    chosen.forEach(boxId => { for (let i = 0; i < b; i++) newChips.push({ id: newId(), box: boxId, color: selectedColor }); });
    setChips(newChips);
  }

  return (
    <div className="root">
      <header className="wrap top">
        <h1 className="title">Caja Mackinder</h1>
        <p className="sub">Arrastra fichas entre la caja central y las 10 cajas grandes.</p>
      </header>

      <div className="wrap layout">
        <section className="panel board-panel">
          <Board chips={chips} onDragStart={onDragStart} onDrop={onDrop} />
        </section>

        <aside className="panel side">
          <div>
            <h2 className="h2">Contadores</h2>
            <div className="stats">
              <Stat label="Total" value={total} />
              <Stat label="Centro" value={counts.center || 0} />
              {Object.keys(GRID_SLOTS).filter(k => k !== "center").map(k => (
                <Stat key={k} label={LABELS[k]} value={counts[k] || 0} />
              ))}
            </div>
          </div>

          <div>
            <h2 className="h2">Nueva ficha</h2>
            <div className="row wrapit">
              <div className="row">
                {COLORS.map(c => (
                  <button key={c} aria-label={`color ${c}`} onClick={() => setSelectedColor(c)}
                    className={`dot ${selectedColor === c ? "dot--sel" : ""}`} style={{ background: c }} />
                ))}
              </div>
              <button className="btn" onClick={() => onAdd(1)}>+1 al centro</button>
              <button className="btn" onClick={() => onAdd(10)}>+10</button>
            </div>
          </div>

          <div>
            <h2 className="h2">Acciones</h2>
            <div className="row wrapit">
              <button className="btn" onClick={resetToCenter}>Enviar todo al centro</button>
              <button className="btn danger" onClick={onClear}>Limpiar</button>
            </div>
          </div>

          <div>
            <h2 className="h2">Preset: multiplicación</h2>
            <div className="row wrapit">
              <label className="lbl">Grupos</label>
              <input type="number" className="inp" min={0} max={10} value={a} onChange={e => setA(Number(e.target.value))} />
              <span className="times">×</span>
              <label className="lbl"> elementos</label>
              <input type="number" className="inp" min={0} max={50} value={b} onChange={e => setB(Number(e.target.value))} />
              <button className="btn" onClick={presetMultiplicacion}>Cargar</button>
            </div>
            <p className="hint">Distribuye fichas en a cajas pequeñas con b fichas cada una.</p>
          </div>
        </aside>
      </div>

      <footer className="wrap foot">  <p>
        Ideal para practicar operaciones con material manipulativo.
        <strong >— Tiffany AI 💎 Edición Especial Ali</strong>
      </p></footer>

      <style>{`
        :root{--bg:#1f2937;--ink:#f9fafb;--muted:#9ca3af;--card:#374151;--line:#4b5563;--shadow:0 1px 2px rgba(0,0,0,.3),0 4px 12px rgba(0,0,0,.25);--radius:16px}
        *{box-sizing:border-box}
        html,body,#root{height:100% margin: 0;}
        .root { min-height: 100%; width: 100vw; background: var(--bg); color: var(--ink);
        font-family: ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,Ubuntu,"Helvetica Neue",Arial; }
        .wrap { max-width: none; width: 100%; margin: 0 auto; padding: 16px; }
        .top{padding-top:24px}
        .title{font-size:clamp(24px,4vw,34px);font-weight:700;margin:0}
        .sub{margin:.5rem 0 0;color:var(--muted)}
        .layout { display: grid; grid-template-columns: minmax(0,1fr) 360px; gap: 16px; height: calc(100vh - 160px); }
        @media (max-width: 900px) { .layout { grid-template-columns: 1fr; height: auto; } }
        .panel { background: var(--card); border: 1px solid var(--line); border-radius: var(--radius);
         box-shadow: var(--shadow); padding: 12px; width: 100%; }
        .panel.board { background: #1f2937; border-color: #0f172a; /* gris oscuro para contraste */ }
        .side{display:flex;flex-direction:column;gap:16px}
        .h2{font-size:18px;margin:0 0 8px 0;color:var(--ink)}
        .row{display:flex;align-items:center;gap:8px}
        .wrapit{flex-wrap:wrap}
        .btn{appearance:none;border:1px solid var(--line);background:#f8fafc;padding:8px 12px;border-radius:12px;box-shadow:var(--shadow);cursor:pointer;color:#111;font-weight:600}
        .btn:hover{background:#f0f3f7}
        .btn:active{transform:scale(.98)}
        .btn.danger{background:#fee2e2;border-color:#fecaca;color:#b91c1c}
        .inp{width:80px;padding:8px;border:1px solid var(--line);border-radius:12px;background:#fff;color:#111}
        .lbl{font-size:13px;color:var(--muted)}
        .times{font-size:18px}
        .hint{font-size:12px;color:var(--muted);margin-top:6px}
        .stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
        .stat{display:flex;align-items:center;justify-content:space-between;border:1px solid var(--line);border-radius:12px;background:#f8fafc;padding:8px 12px;color:#111}
        .stat .k{color:var(--muted)}
       .grid { display: grid; grid-template-rows: repeat(10, 1fr); grid-template-columns: repeat(10, 1fr);
        gap: 16px; height: 100%; width: 100%; min-width: 0; }
       .box { position: relative; border: 1px solid var(--line); border-radius: 16px; overflow: hidden; background: #fafafa; }
        .box.center { background: #eef2f7; }
        .box .tag { position: absolute; top: 6px; left: 8px; font-size: 12px; color: var(--muted);
                    user-select: none; pointer-events: none; }
        .box .well { width: 100%; height: 100%; padding: 10px; display: flex; flex-wrap: wrap;
                    align-content: flex-start; align-items: flex-start; gap: 10px; }
        .chip { width: 40px; aspect-ratio: 1/1; border-radius: 50%; box-shadow: var(--shadow);
        cursor: grab; flex: 0 0 auto; }
        .dot{width:28px;height:28px;border-radius:50%;border:1px solid var(--line)}
        .dot--sel{outline:2px solid #111;outline-offset:2px}
        .foot{font-size:12px;color:var(--muted)}
        .foot strong {
          font-weight: bold;
          color: #9333ea; /* Púrpura Cocosoft */
          text-shadow: 1px 1px 2px rgba(0,0,0,0.3);
        }
      `}</style>
    </div>
  );
}

function Board({ chips, onDragStart, onDrop }) {
  return (
    <div className="grid">
      {Object.entries(GRID_SLOTS).map(([id, pos]) => (
        <DropBox key={id} id={id} pos={pos} chips={chips} onDrop={onDrop} onDragStart={onDragStart} />
      ))}
    </div>
  );
}

function DropBox({ id, pos, chips, onDrop, onDragStart }) {
  const style = { gridRow: `${pos.row} / span ${pos.rowSpan || 1}`, gridColumn: `${pos.col} / span ${pos.colSpan || 1}` };
  const isCenter = id === "center";
  return (
    <div onDragOver={e => e.preventDefault()} onDrop={e => onDrop(id, e)} className={`box ${isCenter ? "center" : ""}`} style={style}>
      <div className="tag">{LABELS[id]}</div>
      <div className="well">
        {chips.filter(c => c.box === id).map(c => (
          <Chip key={c.id} id={c.id} color={c.color} onDragStart={onDragStart} />
        ))}
      </div>
    </div>
  );
}

function Chip({ id, color, onDragStart }) {
  return (
    <div draggable onDragStart={e => onDragStart(e, id)} className="chip" style={{ background: color }} title="Arrástrame" />
  );
}

function Stat({ label, value }) {
  return (
    <div className="stat">
      <span className="k">{label}</span>
      <span className="v" style={{ fontWeight: 600 }}>{value}</span>
    </div>
  );
}
