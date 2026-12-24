import { layoutPart, widthOf } from '@content/part-size';

import type { IPart } from '@content/part-size';

// 갈라지고, 되돌아가고, 다시 모이는 그림의 자리를 계산한다.
// 모든 길은 칸의 아래에서 나와 위로 들어가고, 줄 사이의 틈과 양옆 여백으로만 지나가서 칸을 가로지르지 않는다.
export interface IMapPart extends IPart {
  id: string;
}

export interface IMapEdge {
  from: string;
  to: string;
  // 이 길로 가는 까닭("없으면", "실패하면")
  label?: string;
  // 되돌아가는 길(점선)
  back?: boolean;
  // 멀리 돌아갈 때 지나는 쪽
  side?: 'left' | 'right';
}

export interface IMap {
  // null은 빈 자리
  // apart는 본 흐름과 이어지지 않는 묶음(점선 테두리)
  groups: { title?: string; apart?: boolean; rows: (IMapPart | null)[][] }[];
  edges: IMapEdge[];
}

interface IBox {
  part: IMapPart;
  row: number;
  col: number;
  x: number;
  w: number;
}

// 틈 하나를 지나는 가로 구간. 여러 개면 높이를 나눠 쓴다
interface ITrack {
  gap: number;
  edge: number;
  x1: number;
  x2: number;
  label?: string;
}

const LANE = 13;
const COL_GAP = 20;
const HEAD = 34;
// 칸 하나뿐인 줄이 넓은 그림에서 옆으로 길어지지 않게 하는 한계(좁은 그림의 한 줄 폭)
const MAX_CELL = 334;

const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);

const permutations = <T>(list: T[]): T[][] =>
  list.length < 2
    ? [list]
    : list.flatMap((item, i) =>
        permutations([...list.slice(0, i), ...list.slice(i + 1)]).map((rest) => [item, ...rest]),
      );

export const layoutMap = ({ groups, edges }: IMap, width: number) => {
  const rows = groups.flatMap((group) => group.rows);
  const at = new Map(
    rows.flatMap((row, r) =>
      row.flatMap((part, c) => (part ? [[part.id, { r, c }] as const] : [])),
    ),
  );
  const spot = (id: string) => {
    const found = at.get(id);
    if (!found) throw new Error(`그림에 없는 칸입니다: ${id}`);
    return found;
  };

  // 바로 옆 칸으로 가는 말 없는 길은 가로로, 바로 아랫줄은 틈으로, 나머지는 옆 여백으로 돈다
  const routes = edges.map((edge) => {
    const a = spot(edge.from);
    const b = spot(edge.to);
    const beside = a.r === b.r && Math.abs(a.c - b.c) === 1 && !edge.label && !edge.back;
    const kind = beside ? 'side' : b.r === a.r + 1 ? 'down' : b.r === a.r ? 'under' : 'around';
    return { a, b, kind } as const;
  });
  const lanes = { left: [] as number[], right: [] as number[] };
  routes.forEach((route, i) => {
    if (route.kind === 'around') lanes[edges[i].side ?? 'right'].push(i);
  });

  const hasBox = groups.some((group) => group.title);
  const left = 4 + lanes.left.length * LANE;
  const right = width - 4 - lanes.right.length * LANE;
  const pad = hasBox ? 9 : 0;
  const boxes = rows.map((row, r) => {
    const room = right - left - pad * 2;
    const w = Math.min((room - COL_GAP * (row.length - 1)) / row.length, MAX_CELL);
    const start = left + pad + (room - w * row.length - COL_GAP * (row.length - 1)) / 2;
    return row.flatMap<IBox>((part, c) =>
      part ? [{ part, row: r, col: c, x: start + c * (w + COL_GAP), w }] : [],
    );
  });
  const boxOf = (id: string) => boxes.flat().find((box) => box.part.id === id) as IBox;
  const laneX = (i: number) => {
    const l = lanes.left.indexOf(i);
    return l >= 0 ? left - LANE * (l + 0.5) - 1 : right + LANE * (lanes.right.indexOf(i) + 0.5) + 1;
  };

  // 나오고 들어가는 자리. 곧게 내려갈 수 있으면 곧게, 서로 붙으면 조금씩 밀어낸다
  interface IPort {
    edge: number;
    gap: number;
    x: number;
    min: number;
    max: number;
  }
  const ports: IPort[] = [];
  const outPort: IPort[] = [];
  const inPort: IPort[] = [];
  routes.forEach((route, i) => {
    if (route.kind === 'side') return;
    const s = boxOf(edges[i].from);
    const t = boxOf(edges[i].to);
    const range = (box: IBox) => ({ min: box.x + 14, max: box.x + box.w - 14 });
    const both = {
      min: Math.max(range(s).min, range(t).min),
      max: Math.min(range(s).max, range(t).max),
    };
    const center = (box: IBox) => box.x + box.w / 2;
    if (route.kind === 'down' && both.min <= both.max) {
      const x = clamp(s.w < t.w ? center(s) : center(t), both.min, both.max);
      const port = { edge: i, gap: route.a.r, x, ...both };
      ports.push(port);
      outPort[i] = port;
      inPort[i] = port;
      return;
    }
    const toward = (box: IBox, x: number) =>
      clamp(x, center(box) - box.w / 4, center(box) + box.w / 4);
    const far = route.kind === 'around' ? laneX(i) : undefined;
    outPort[i] = { edge: i, gap: route.a.r, x: toward(s, far ?? center(t)), ...range(s) };
    // 같은 줄로 돌아갈 때는 아래로 들어가고, 나머지는 위로 들어간다
    inPort[i] = {
      edge: i,
      gap: route.kind === 'under' ? route.b.r : route.b.r - 1,
      x: toward(t, far ?? center(s)),
      ...range(t),
    };
    ports.push(outPort[i], inPort[i]);
  });
  // 묶음 제목 위로 화살표가 지나가지 않게, 비켜 갈 수 있으면 제목 오른쪽으로 들어간다
  let firstRow = 0;
  groups.forEach((group) => {
    const free = left + 22 + widthOf(group.title ?? '', 15);
    ports.forEach((port) => {
      if (!group.title || port.gap !== firstRow - 1 || inPort[port.edge] !== port) return;
      if (free > port.max) return;
      port.min = Math.max(port.min, free);
      port.x = Math.max(port.x, free);
    });
    firstRow += group.rows.length;
  });
  for (let round = 0; round < 60; round += 1) {
    ports.forEach((p, i) =>
      ports.slice(i + 1).forEach((q) => {
        const lack = 18 - Math.abs(p.x - q.x);
        if (p.gap !== q.gap || lack <= 0) return;
        const [l, r] = p.x <= q.x ? [p, q] : [q, p];
        l.x = clamp(l.x - lack / 2, l.min, l.max);
        r.x = clamp(r.x + lack / 2, r.min, r.max);
      }),
    );
  }

  const tracks: ITrack[] = routes.flatMap((route, i) => {
    const { label } = edges[i];
    const o = outPort[i];
    const n = inPort[i];
    if (route.kind === 'side') return [];
    if (route.kind === 'around') {
      return [
        { gap: o.gap, edge: i, x1: o.x, x2: laneX(i), label },
        { gap: n.gap, edge: i, x1: laneX(i), x2: n.x },
      ];
    }
    return o === n && !label ? [] : [{ gap: o.gap, edge: i, x1: o.x, x2: n.x, label }];
  });

  // 글자는 세로선을 가장 덜 가리는 자리에 둔다. 비슷하면 앞에 적은 자리가 먼저다
  const labelAt = (track: ITrack) => {
    const half = widthOf(track.label ?? '', 13) / 2 + 3;
    const { x1, x2 } = track;
    const dir = x2 >= x1 ? 1 : -1;
    const step = half + 6;
    const spots =
      x1 === x2
        ? [x1 + step, x1 - step]
        : [(x1 + x2) / 2, x1 + dir * step, x2 - dir * step, x1 - dir * step, x2 + dir * step];
    const lines = ports.filter((port) => port.gap === track.gap).map((port) => port.x);
    const penalty = (x: number, i: number) => {
      const out = x - half < 2 || x + half > width - 2 ? 1.5 : 0;
      return lines.filter((line) => Math.abs(line - x) < half + 1).length + out + i * 0.1;
    };
    const best = spots.reduce((min, _, i) =>
      penalty(spots[i], i) < penalty(spots[spots.indexOf(min)], spots.indexOf(min))
        ? spots[i]
        : min,
    );
    return { x: clamp(best, half + 2, width - half - 2), half };
  };

  // 서로 겹치지 않는 구간끼리는 같은 높이에 둔다
  const extent = (track: ITrack) => {
    const { x, half } = labelAt(track);
    const xs = [track.x1, track.x2, ...(track.label ? [x - half, x + half] : [])];
    return [Math.min(...xs) - 5, Math.max(...xs) + 5];
  };
  const levelsOf = (order: ITrack[]) =>
    order.reduce<ITrack[][]>((levels, track) => {
      const last = levels.at(-1);
      const [lo, hi] = extent(track);
      const fits = last?.every((other) => {
        const [l, h] = extent(other);
        return hi < l || h < lo;
      });
      return last && fits ? [...levels.slice(0, -1), [...last, track]] : [...levels, [track]];
    }, []);

  // 틈마다 가로 구간의 높이 순서를 바꿔 보며 선과 글자가 가장 덜 겹치는 순서를 고른다
  const cost = (order: ITrack[], gap: number) => {
    const level = (edge: number, out: boolean) => {
      const found = order.map((t, i) => ({ t, i })).filter(({ t }) => t.edge === edge);
      return (out ? found[0] : found.at(-1))?.i;
    };
    const drops = ports
      .filter((port) => port.gap === gap)
      .map((port) => {
        const isOut = outPort[port.edge] === port;
        const isIn = inPort[port.edge] === port;
        const under = routes[port.edge].kind === 'under';
        const lv = level(port.edge, isOut);
        if (isOut && isIn) return { edge: port.edge, x: port.x, from: -1, to: order.length };
        return isOut || under
          ? { edge: port.edge, x: port.x, from: -1, to: lv ?? order.length }
          : { edge: port.edge, x: port.x, from: lv ?? -1, to: order.length };
      });
    return order.reduce(
      (sum, track, i) => {
        const lo = Math.min(track.x1, track.x2);
        const hi = Math.max(track.x1, track.x2);
        const text = labelAt(track);
        return (
          sum +
          drops.reduce((n, drop) => {
            if (drop.edge === track.edge || i <= drop.from - 0.5 || i >= drop.to + 0.5) return n;
            const cross = drop.x > lo && drop.x < hi ? 2 : 0;
            const cover = track.label && Math.abs(drop.x - text.x) < text.half ? 5 : 0;
            return n + cross + cover;
          }, 0)
        );
      },
      levelsOf(order).length * 0.5,
    );
  };
  const orderOf = (gap: number) => {
    const here = tracks.filter((track) => track.gap === gap);
    if (here.length > 6) return here;
    return permutations(here).reduce((best, order) =>
      cost(order, gap) < cost(best, gap) ? order : best,
    );
  };
  const orders = new Map([-1, ...rows.keys()].map((gap) => [gap, orderOf(gap)]));

  // 위에서부터 쌓으며 실제 높이를 정한다
  const trackY = new Map<ITrack, number>();
  const rowY: number[] = [];
  const rowH = boxes.map((row) =>
    Math.max(...row.map(({ part, w }) => layoutPart(part, part.ask ? w - 12 : w).h)),
  );
  const areas: {
    title: string;
    titleX: number;
    apart?: boolean;
    x: number;
    y: number;
    w: number;
    h: number;
  }[] = [];
  // 묶음 제목은 왼쪽에 두고, 화살표가 지나가면 비어 있는 쪽으로 옮긴다
  const titleAt = (title: string, gap: number) => {
    const w = widthOf(title, 15);
    const entries = ports.filter((port) => port.gap === gap && inPort[port.edge] === port);
    const spots = [
      left + 12,
      ...entries.map((port) => port.x + 10).filter((x) => x + w < right - 12),
      right - 12 - w,
    ];
    const hits = (x: number) =>
      entries.filter((port) => port.x > x - 6 && port.x < x + w + 6).length;
    return spots.reduce((best, x) => (hits(x) < hits(best) ? x : best));
  };
  let y = 4;
  const passGap = (gap: number) => {
    const order = orders.get(gap) ?? [];
    levelsOf(order).forEach((level) => {
      y += level.some((track) => track.label) ? 24 : 12;
      level.forEach((track) => trackY.set(track, y));
    });
    const used = ports.some((port) => port.gap === gap);
    if (gap >= 0 || order.length > 0) y += used ? 20 : 12;
  };
  passGap(-1);
  groups.forEach((group) => {
    const top = y;
    if (group.title) y += HEAD;
    group.rows.forEach((_, i) => {
      const r = rowY.length;
      rowY.push(y);
      y += rowH[r];
      if (i === group.rows.length - 1 && group.title) {
        y += 9;
        areas.push({
          title: group.title,
          titleX: titleAt(group.title, r - group.rows.length),
          apart: group.apart,
          x: left,
          y: top,
          w: right - left,
          h: y - top,
        });
      }
      passGap(r);
    });
  });

  // 꺾이는 곳을 둥글린 길
  const curve = (points: [number, number][]) =>
    points.reduce((path, [px, py], i) => {
      if (i === 0) return `M${px.toFixed(1)} ${py.toFixed(1)}`;
      const next = points[i + 1];
      if (!next) return `${path} L${px.toFixed(1)} ${py.toFixed(1)}`;
      const [ax, ay] = points[i - 1];
      const toward = (qx: number, qy: number) => {
        const len = Math.hypot(qx - px, qy - py) || 1;
        const cut = Math.min(6, len / 2) / len;
        return `${(px + (qx - px) * cut).toFixed(1)} ${(py + (qy - py) * cut).toFixed(1)}`;
      };
      return `${path} L${toward(ax, ay)} Q${px.toFixed(1)} ${py.toFixed(1)} ${toward(...next)}`;
    }, '');

  return {
    height: y,
    groups: areas,
    nodes: boxes.flat().map(({ part, row, x, w }) => ({ part, x, w, y: rowY[row], h: rowH[row] })),
    edges: edges.map((edge, i) => {
      const { a, b, kind } = routes[i];
      const key = `${edge.from}-${edge.to}-${edge.label ?? ''}`;
      if (kind === 'side') {
        const s = boxOf(edge.from);
        const t = boxOf(edge.to);
        const goRight = b.c > a.c;
        const mid = rowY[a.r] + rowH[a.r] / 2;
        const from = goRight ? s.x + s.w + 3 : s.x - 3;
        const to = goRight ? t.x - 3 : t.x + t.w + 3;
        const d = goRight ? -7 : 7;
        return {
          key,
          back: edge.back,
          path: `M${from} ${mid} L${to} ${mid}`,
          tip: `${to + d},${mid - 5} ${to},${mid} ${to + d},${mid + 5}`,
          label: undefined,
        };
      }
      const mine = tracks.filter((track) => track.edge === i);
      const start: [number, number] = [outPort[i].x, rowY[a.r] + rowH[a.r] + 3];
      const up = kind === 'under';
      const end: [number, number] = [inPort[i].x, up ? rowY[b.r] + rowH[b.r] + 4 : rowY[b.r] - 4];
      const middle = mine.flatMap<[number, number]>((track) => {
        const ty = trackY.get(track) ?? 0;
        return track.x1 === track.x2
          ? []
          : [
              [track.x1, ty],
              [track.x2, ty],
            ];
      });
      const d = up ? 7 : -7;
      const first = mine[0];
      const spotOf = first?.label ? labelAt(first) : undefined;
      return {
        key,
        back: edge.back,
        path: curve([start, ...middle, end]),
        tip: `${end[0] - 5},${end[1] + d} ${end[0]},${end[1]} ${end[0] + 5},${end[1] + d}`,
        label:
          first?.label && spotOf
            ? {
                text: first.label,
                x: spotOf.x,
                y: (trackY.get(first) ?? 0) - (first.x1 === first.x2 ? 0 : 6),
              }
            : undefined,
      };
    }),
  };
};
