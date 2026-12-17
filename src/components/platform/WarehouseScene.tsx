"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

/* 3D row of the workspace section: a warehouse robot's LiDAR sweep with cuboids, beside the robot's camera frame.
   Each cuboid is outlined in the camera view as it's placed, so you can see what every box is. */

type Box = { x0: number; y0: number; x1: number; y1: number };
type Obj = {
  id: string;
  label: string;
  color: string;
  front: Box; // near face in the LiDAR view (1000 x 1000)
  k: number; // back face = near face scaled toward the vanishing point
  camera: Box; // same object in the camera frame (1000 x 747)
};

const VP = [540, 150] as const;
const OBJECTS: readonly Obj[] = [
  {
    id: "pallet",
    label: "pallet_load",
    color: "#38bdf8",
    front: { x0: 615, y0: 535, x1: 735, y1: 692 },
    k: 0.93,
    camera: { x0: 649, y0: 365, x1: 811, y1: 601 },
  },
  {
    id: "person",
    label: "person",
    color: "#facc15",
    front: { x0: 367, y0: 350, x1: 428, y1: 524 },
    k: 0.975,
    camera: { x0: 369, y0: 299, x1: 429, y1: 459 },
  },
  {
    id: "forklift",
    label: "forklift",
    color: "#ff7300",
    front: { x0: 524, y0: 226, x1: 600, y1: 400 },
    k: 0.96,
    camera: { x0: 507, y0: 258, x1: 583, y1: 413 },
  },
];
const STEP_MS = 1300;

const toward = (x: number, y: number, k: number) =>
  [VP[0] + (x - VP[0]) * k, VP[1] + (y - VP[1]) * k] as const;

function Cuboid({ o, selected }: { o: Obj; selected: boolean }) {
  const { x0, y0, x1, y1 } = o.front;
  const near = [
    [x0, y0],
    [x1, y0],
    [x1, y1],
    [x0, y1],
  ] as const;
  const far = near.map(([x, y]) => toward(x, y, o.k));
  const poly = (pts: readonly (readonly [number, number])[]) =>
    pts.map((p) => p.join(",")).join(" ");
  return (
    <g
      className="animate-[layer-in_400ms_ease-out_both]"
      stroke={o.color}
      strokeWidth={selected ? 2.5 : 1.75}
      vectorEffect="non-scaling-stroke"
    >
      <polygon
        points={poly(far)}
        fill="none"
        strokeOpacity={0.6}
        vectorEffect="non-scaling-stroke"
      />
      {near.map(([x, y], i) => (
        <line
          key={i}
          x1={x}
          y1={y}
          x2={far[i][0]}
          y2={far[i][1]}
          strokeOpacity={0.6}
          vectorEffect="non-scaling-stroke"
        />
      ))}
      <polygon
        points={poly(near)}
        fill={o.color}
        fillOpacity={selected ? 0.18 : 0.08}
        vectorEffect="non-scaling-stroke"
      />
      <g transform={`translate(${far[0][0]},${far[0][1] - 4})`} stroke="none">
        <rect
          y={-17}
          width={o.label.length * 7.4 + 12}
          height={17}
          rx={3}
          fill={o.color}
        />
        <text x={6} y={-5} fontSize={11.5} fontWeight={600} fill="#0b0b0b">
          {o.label}
        </text>
      </g>
    </g>
  );
}

export function WarehouseScene({
  active,
  reduced,
}: {
  active: boolean;
  reduced: boolean;
}) {
  const [placed, setPlaced] = useState(0);
  const shown = reduced ? OBJECTS.length : placed;

  useEffect(() => {
    if (!active || reduced) return;
    const ids = OBJECTS.map((_, i) =>
      window.setTimeout(() => setPlaced(i + 1), 700 + i * STEP_MS),
    );
    return () => ids.forEach((id) => window.clearTimeout(id));
  }, [active, reduced]);

  const visible = OBJECTS.slice(0, shown);
  const current = shown - 1;

  return (
    <div className="absolute inset-0 bg-black">
      <Image
        src="/assets/platform/annotation/warehouse-lidar.webp"
        alt=""
        fill
        unoptimized
        className="object-cover"
      />
      <svg
        viewBox="0 0 1000 1000"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full"
      >
        {visible.map((o, i) => (
          <Cuboid key={o.id} o={o} selected={i === current} />
        ))}
      </svg>

      <span className="absolute top-3 left-3 rounded-[5px] border border-white/10 bg-black/60 px-2 py-1 text-[11px] leading-[14px] text-white/70 backdrop-blur">
        Perspective
      </span>

      {/* The robot's camera at the same moment, with the same objects outlined */}
      <figure className="absolute bottom-3 left-3 w-[40%] overflow-hidden rounded-lg border border-white/15 bg-black shadow-[0_12px_32px_-12px_rgba(0,0,0,0.8)]">
        <div className="relative aspect-[1000/747]">
          <Image
            src="/assets/platform/annotation/warehouse-camera.webp"
            alt=""
            fill
            unoptimized
            className="object-cover"
          />
          <svg viewBox="0 0 1000 747" className="absolute inset-0 size-full">
            {visible.map((o, i) => (
              <rect
                key={o.id}
                x={o.camera.x0}
                y={o.camera.y0}
                width={o.camera.x1 - o.camera.x0}
                height={o.camera.y1 - o.camera.y0}
                fill={o.color}
                fillOpacity={i === current ? 0.18 : 0}
                stroke={o.color}
                strokeWidth={i === current ? 2.5 : 1.5}
                vectorEffect="non-scaling-stroke"
                className="animate-[layer-in_400ms_ease-out_both]"
              />
            ))}
          </svg>
        </div>
        <figcaption className="bg-black/80 px-2 py-1 text-[10px] text-white/60 sm:text-[11px]">
          camera_front.jpg
        </figcaption>
      </figure>
    </div>
  );
}
