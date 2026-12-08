import { flowH, flowV, ridge, rng } from '../../lib/geometry';
import type { FigureId } from '../../content/types';
import { Arrow, Line, T, type Drawing } from './Figure';

// The words inside the drawings. Kept together so they can be checked against the fact sheet in one place.
export const figureText = {
  agent: {
    via: 'through MCP servers',
    telemetry: 'Telemetry tools',
    database: 'Database tools',
    agent: 'Agent',
    agentSub: ['LLM following a', 'structured step list'],
    classify: 'Classify',
    classifySub: ['reliability', 'performance', 'crash'],
    verify: 'Verify',
    verifySub: ['against raw telemetry', 'and database records'],
    report: 'Readiness report',
    reportSub: ['known failures matched,', 'no duplicate work items'],
    feedback: 'each miss refines the prompt',
    raw: 'raw records',
  },
  strata: {
    layers: [
      { name: 'UI', tech: '' },
      { name: 'Front end', tech: 'React, TypeScript' },
      { name: 'Back end', tech: 'C#' },
      { name: 'Data layer', tech: '' },
    ],
    pass: 'one pass of the agent skills',
    outHead: 'generated at every layer',
    out: ['Production code', 'Test code', 'Edge cases'],
  },
  confluence: {
    main: 'Ads platform monorepo',
    repo: 'Desktop app repository',
    repoSub: '100+ packages, 2+ years behind',
    join: 'One cutover',
    joinSub: '1 day of team downtime',
    before: ['npm', 'Webpack 4', 'Enzyme', 'CloudBuild'],
    after: ['pnpm', 'Webpack 5', 'React Testing Library', 'BuildXL'],
  },
  launch: {
    sources: ['Desktop', 'Web', 'API'],
    join: 'Delivered on schedule',
    pilot: 'pilot',
    all: 'All users',
    watch: ['usage watched with', 'the product manager'],
  },
  lifecycle: {
    phases: [
      { when: '2022 to 2023', name: 'Build', sub: ['React Native client,', 'C# back end'] },
      { when: 'on-call owner', name: 'Operate', sub: ['server availability above 99%,', 'login above 95%'] },
      { when: '2025 to 2026', name: 'Retire', sub: ['99% of users moved,', 'fewer than 5 complaints'] },
    ],
    web: 'existing web app',
  },
};

function agent(w: number, narrow: boolean): Drawing {
  const t = figureText.agent;
  if (narrow) {
    const cx = 30;
    const x2 = Math.round(w * 0.52);
    const lx = 70;
    return {
      h: 540,
      node: (
        <>
          <T x={0} y={12} c="t-k" lines={t.via} />
          <T x={0} y={38} c="t-n" lines={t.telemetry} />
          <T x={x2} y={38} c="t-n" lines={t.database} />
          <Line d={`M${cx} 56V130`} />
          <Line d={flowV(x2 + cx, 56, cx, 130, 0.6)} />
          <circle className="f-dot" cx={cx} cy={56} r={5} />
          <circle className="f-dot" cx={x2 + cx} cy={56} r={5} />
          <Line d={`M${cx} 174V500`} />
          <circle className="f-node" cx={cx} cy={152} r={22} />
          <circle className="f-dot" cx={cx} cy={152} r={4} />
          <T x={lx} y={148} c="t-n" lines={t.agent} />
          <T x={lx} y={168} c="t-s" lines={t.agentSub} />
          <circle className="f-dot" cx={cx} cy={276} r={7} />
          <T x={lx} y={272} c="t-n" lines={t.classify} />
          <T x={lx} y={292} c="t-s" lines={t.classifySub.join(', ')} />
          <path className="f-dash f-late" d="M22 384C-2 344 -2 226 12 176" />
          <g className="f-late">
            <Arrow x={13} y={174} dir="up" />
          </g>
          <T x={lx} y={336} c="t-k" lines={t.feedback} />
          <circle className="f-dot" cx={cx} cy={388} r={7} />
          <T x={lx} y={384} c="t-n" lines={t.verify} />
          <T x={lx} y={404} c="t-s" lines={t.verifySub} />
          <circle className="f-sun" cx={cx} cy={500} r={7} />
          <T x={lx} y={496} c="t-n" lines={t.report} />
          <T x={lx} y={516} c="t-s" lines={t.reportSub} />
        </>
      ),
    };
  }
  const y = 176;
  const y1 = 116;
  const y2 = 236;
  const sx = 140;
  const xa = Math.round(w * 0.38);
  const xc = Math.round(w * 0.56);
  const xv = Math.round(w * 0.73);
  return {
    h: 340,
    node: (
      <>
        <T x={0} y={y - 4} c="t-k" lines={t.via} />
        <T x={0} y={y1 + 5} c="t-n" lines={t.telemetry} />
        <T x={0} y={y2 + 5} c="t-n" lines={t.database} />
        <Line d={flowH(sx, y1, xa - 26, y)} />
        <Line d={flowH(sx, y2, xa - 26, y)} />
        <circle className="f-dot" cx={sx} cy={y1} r={5} />
        <circle className="f-dot" cx={sx} cy={y2} r={5} />
        <Line d={`M${xa + 26} ${y}H${w - 12}`} />
        <circle className="f-node" cx={xa} cy={y} r={26} />
        <circle className="f-dot" cx={xa} cy={y} r={4.5} />
        <T x={xa} y={y - 38} c="t-n" lines={t.agent} anchor="middle" />
        <T x={xa} y={y + 52} c="t-s" lines={t.agentSub} anchor="middle" />
        <circle className="f-dot" cx={xc} cy={y} r={7} />
        <T x={xc} y={y - 22} c="t-n" lines={t.classify} anchor="middle" />
        <T x={xc} y={y + 32} c="t-s" lines={t.classifySub} anchor="middle" />
        <circle className="f-dot" cx={xv} cy={y} r={7} />
        <T x={xv} y={y - 22} c="t-n" lines={t.verify} anchor="middle" />
        <T x={xv} y={y + 32} c="t-s" lines={t.verifySub} anchor="middle" />
        <circle className="f-sun" cx={w - 8} cy={y} r={7} />
        <T x={w} y={y - 22} c="t-n" lines={t.report} anchor="end" />
        <T x={w} y={y + 32} c="t-s" lines={t.reportSub} anchor="end" />
        <g className="f-late">
          <path className="f-dash" d={`M${xv} ${y - 44}C${xv} ${20} ${xa} ${20} ${xa} ${y - 66}`} />
          <Arrow x={xa} y={y - 64} dir="down" />
          <T x={(xa + xv) / 2} y={34} c="t-k" lines={t.feedback} anchor="middle" />
          <path className="f-dash" d={`M${sx + 6} ${y2 + 8}C${xa} ${y2 + 96} ${xv} ${y2 + 110} ${xv} ${y + 82}`} />
          <Arrow x={xv} y={y + 80} dir="up" />
          <T x={(xa + xv) / 2 - 20} y={330} c="t-k" lines={t.raw} anchor="middle" />
        </g>
      </>
    ),
  };
}

function strata(w: number, narrow: boolean): Drawing {
  const t = figureText.strata;
  const lw = narrow ? w : Math.round(w * 0.6);
  const top = 44;
  const lh = 56;
  const bottom = top + lh * 4;
  const core = Math.round(lw * 0.62);
  const ox = narrow ? 0 : Math.round(w * 0.68);
  const oy = narrow ? bottom + 52 : top + 30;
  return {
    h: narrow ? bottom + 170 : bottom + 24,
    node: (
      <>
        <clipPath id="strata-clip">
          <rect x={0} y={0} width={lw} height={bottom} />
        </clipPath>
        <g clipPath="url(#strata-clip)">
          {t.layers.map((_, i) => (
            <path key={i} className="strata-1" d={ridge(lw, bottom, top + lh * i + 4, 3.5, 150, 40 + i * 7)} />
          ))}
        </g>
        {t.layers.map((l, i) => (
          <g key={l.name}>
            <T x={16} y={top + lh * i + 36} c="t-n" lines={l.name} />
            {l.tech && <T x={Math.min(core - 20, lw - 16)} y={top + lh * i + 36} c="t-s" lines={l.tech} anchor="end" />}
          </g>
        ))}
        <T x={core} y={14} c="t-k" lines={t.pass} anchor={narrow ? 'end' : 'middle'} />
        <Line d={`M${core} 26V${bottom + 14}`} />
        {t.layers.map((l, i) => (
          <circle key={l.name} className="f-node" cx={core} cy={top + lh * i + 31} r={6} />
        ))}
        <T x={ox} y={oy} c="t-k" lines={t.outHead} />
        {t.out.map((o, i) => (
          <g key={o}>
            <circle className="f-dot" cx={ox + 5} cy={oy + 27 + i * 30} r={4} />
            <T x={ox + 20} y={oy + 32 + i * 30} c="t-n" lines={o} />
          </g>
        ))}
      </>
    ),
  };
}

function confluence(w: number, narrow: boolean): Drawing {
  const t = figureText.confluence;
  // One thin line per package: 104 of them, each on a slightly different course so they braid like streams.
  const N = 104;
  const r = rng(5);
  const lines = Array.from({ length: N }, (_, i) => ({ i, at: i + (r() - 0.5) * 1.6, bend: (r() - 0.5) * 0.16 }));
  if (narrow) {
    const mx = w - 16;
    const yj = 330;
    return {
      h: 520,
      node: (
        <>
          <path className="f-bed" strokeWidth={12} d={`M${mx} 0V514`} />
          <Line d={`M${mx} 0V514`} />
          <T x={mx - 18} y={14} c="t-n" lines={t.main} anchor="end" />
          <T x={0} y={56} c="t-n" lines={t.repo} />
          <T x={0} y={76} c="t-s" lines={t.repoSub} />
          {lines.map((l) => (
            <Line key={l.i} thin d={flowV(l.at * 1.25, 92, mx, yj, 0.62 + l.bend)} />
          ))}
          <circle className="f-node" cx={mx} cy={yj} r={8} />
          <T x={mx - 20} y={yj + 30} c="t-n" lines={t.join} anchor="end" />
          <T x={mx - 20} y={yj + 50} c="t-s" lines={t.joinSub} anchor="end" />
          <g className="f-late">
            <T x={0} y={420} c="t-k" lines="before" />
            <T x={0} y={442} c="t-s" lines={t.before} lh={19} />
            <T x={100} y={420} c="t-k" lines="after" />
            <T x={100} y={442} c="t-s" lines={t.after} lh={19} />
          </g>
        </>
      ),
    };
  }
  const my = 70;
  const xj = Math.round(w * 0.6);
  const bx = Math.round(w * 0.66);
  const ax = Math.round(w * 0.83);
  return {
    h: 358,
    node: (
      <>
        <path className="f-bed" strokeWidth={14} d={`M0 ${my}H${w}`} />
        <Line d={`M0 ${my}H${w}`} />
        <T x={0} y={36} c="t-n" lines={t.main} />
        <T x={0} y={164} c="t-n" lines={t.repo} />
        {lines.map((l) => (
          <Line
            key={l.i}
            thin
            d={`M0 ${(182 + l.at * 1.4).toFixed(1)}C${(xj * (0.5 + l.bend)).toFixed(1)} ${(182 + l.at * 1.4).toFixed(1)} ${(xj * (0.62 + l.bend)).toFixed(1)} ${my} ${xj} ${my}`}
          />
        ))}
        <T x={0} y={352} c="t-s" lines={t.repoSub} />
        <circle className="f-node" cx={xj} cy={my} r={8} />
        <T x={xj} y={24} c="t-n" lines={t.join} anchor="middle" />
        <T x={xj} y={44} c="t-s" lines={t.joinSub} anchor="middle" />
        <g className="f-late">
          <T x={bx} y={190} c="t-k" lines="before" />
          <T x={bx} y={216} c="t-s" lines={t.before} lh={22} />
          <T x={ax} y={190} c="t-k" lines="after" />
          <T x={ax} y={216} c="t-s" lines={t.after} lh={22} />
          <line className="f-rule" x1={bx} x2={Math.min(w, ax + 150)} y1={198} y2={198} />
        </g>
      </>
    ),
  };
}

function launch(w: number, narrow: boolean): Drawing {
  const t = figureText.launch;
  const ys = [48, 116, 184];
  const y = 116;
  const lx = narrow ? 68 : 96;
  const xj = Math.round(w * (narrow ? 0.45 : 0.42));
  const xp = Math.round(w * 0.66);
  const half = 34;
  const k1 = xp + (w - xp) * 0.5;
  const k2 = w - (w - xp) * 0.45;
  return {
    h: 232,
    node: (
      <>
        {t.sources.map((s, i) => (
          <g key={s}>
            <T x={0} y={ys[i] + 5} c="t-n" lines={s} />
            <Line d={flowH(lx, ys[i], xj, y, 0.55)} />
            <circle className="f-dot" cx={lx} cy={ys[i]} r={5} />
          </g>
        ))}
        <Line d={`M${xj} ${y}H${xp}`} />
        <path className="f-fill f-late" d={`M${xp} ${y}C${k1} ${y} ${k2} ${y - half} ${w} ${y - half}V${y + half}C${k2} ${y + half} ${k1} ${y} ${xp} ${y}Z`} />
        <Line d={`M${xp} ${y}C${k1} ${y} ${k2} ${y - half} ${w} ${y - half}`} />
        <Line d={`M${xp} ${y}C${k1} ${y} ${k2} ${y + half} ${w} ${y + half}`} />
        <circle className="f-node" cx={xj} cy={y} r={8} />
        <T x={xj + 4} y={narrow ? 92 : 90} c="t-n" lines={t.join} />
        <T x={(xj + xp) / 2 + 4} y={y + 26} c="t-k" lines={t.pilot} anchor="middle" />
        <T x={w} y={narrow ? 58 : 62} c="t-n" lines={t.all} anchor="end" />
        <T x={w} y={y + half + 30} c="t-s" lines={narrow ? t.watch : t.watch.join(' ')} anchor="end" />
      </>
    ),
  };
}

function lifecycle(w: number, narrow: boolean): Drawing {
  const t = figureText.lifecycle;
  if (narrow) {
    const x = 20;
    const ys = [14, 132, 250];
    const wy = 404;
    return {
      h: 440,
      node: (
        <>
          <path className="f-bed" strokeWidth={10} d={`M0 ${wy}H${w}`} />
          <path className="f-dash" d={`M0 ${wy}H${w}`} />
          <Line d={`M${x} ${ys[0]}V336C${x} 384 62 ${wy} 116 ${wy}H${w}`} />
          {t.phases.map((p, i) => (
            <g key={p.name}>
              <circle className={i === 2 ? 'f-sun' : 'f-dot'} cx={x} cy={ys[i]} r={7} />
              <T x={48} y={ys[i] + 2} c="t-k" lines={p.when} />
              <T x={48} y={ys[i] + 26} c="t-n" lines={p.name} />
              <T x={48} y={ys[i] + 47} c="t-s" lines={p.sub} />
            </g>
          ))}
          <T x={w} y={wy + 28} c="t-k" lines={t.web} anchor="end" />
        </>
      ),
    };
  }
  const y = 112;
  const wy = 196;
  const xs = [0, Math.round(w * 0.31), Math.round(w * 0.66)];
  const xd = Math.round(w * 0.74);
  const xe = Math.round(w * 0.9);
  return {
    h: 236,
    node: (
      <>
        <path className="f-bed" strokeWidth={10} d={`M0 ${wy}H${w}`} />
        <path className="f-dash" d={`M0 ${wy}H${xe}`} />
        <Line d={`M7 ${y}H${xd}C${xd + (xe - xd) * 0.55} ${y} ${xe - (xe - xd) * 0.55} ${wy} ${xe} ${wy}H${w}`} />
        {t.phases.map((p, i) => (
          <g key={p.name}>
            <circle className={i === 2 ? 'f-sun' : 'f-dot'} cx={xs[i] + 7} cy={y} r={7} />
            <T x={xs[i]} y={14} c="t-k" lines={p.when} />
            <T x={xs[i]} y={40} c="t-n" lines={p.name} />
            <T x={xs[i]} y={62} c="t-s" lines={p.sub} />
          </g>
        ))}
        <T x={0} y={wy + 30} c="t-k" lines={t.web} />
      </>
    ),
  };
}

export const drawings: Record<FigureId, { draw: (w: number, narrow: boolean) => Drawing; narrowAt?: number }> = {
  agent: { draw: agent, narrowAt: 800 },
  strata: { draw: strata, narrowAt: 620 },
  confluence: { draw: confluence, narrowAt: 720 },
  launch: { draw: launch, narrowAt: 520 },
  lifecycle: { draw: lifecycle, narrowAt: 640 },
};
