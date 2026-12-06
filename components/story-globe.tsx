'use client';

import { geoDistance, geoGraticule10, geoInterpolate, geoOrthographic, geoPath } from 'd3-geo';
import { useEffect, useRef } from 'react';
import { feature } from 'topojson-client';
import type { Topology } from 'topojson-specification';
import { palette } from '@/lib/palette';
import { cn } from '@/lib/utils';

// Longitude, latitude.
const austin: [number, number] = [-97.74, 30.27];

// Illustrative places women have come to Austin from; drawn as arcs when `connections` is set.
const origins: [number, number][] = [
  [-74.0, 40.7], // New York
  [-71.1, 42.4], // Boston
  [-79.4, 43.7], // Toronto
  [-87.6, 41.9], // Chicago
  [-84.4, 33.7], // Atlanta
  [-80.2, 25.8], // Miami
  [-105.0, 39.7], // Denver
  [-122.3, 47.6], // Seattle
  [-118.2, 34.1], // Los Angeles
  [-99.1, 19.4], // Mexico City
  [-66.1, 18.5], // San Juan
  [-74.1, 4.7], // Bogotá
  [-77.0, -12.0], // Lima
  [-46.6, -23.5], // São Paulo
  [-58.4, -34.6], // Buenos Aires
  [-0.1, 51.5], // London
  [2.35, 48.9], // Paris
  [-3.7, 40.4], // Madrid
  [-17.4, 14.7], // Dakar
  [3.4, 6.5], // Lagos
];

// One trip along an arc, in milliseconds. Slow on purpose: the travelers should drift, not race.
const TRIP = 9000;
const routes = origins.map(origin => geoInterpolate(origin, austin));

// A classic blue-and-green globe drawn on canvas. By default it turns slowly (holding still for reduced
// motion). With `connections` it holds on the Americas and draws arcs from around the world to a pin on Austin,
// with soft lights drifting along each arc toward Austin (still for reduced motion).
export function StoryGlobe({ className, connections = false }: { className?: string; connections?: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext('2d');
    if (!el || !ctx) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const spin = !connections && !reduced;
    const travel = connections && !reduced;
    const size = el.offsetWidth * 2;
    el.width = size;
    el.height = size;
    const c = size / 2;
    const r = c * 0.9; // The rest of the canvas is room for the glow.
    const projection = geoOrthographic()
      .scale(r)
      .translate([c, c])
      .rotate(connections ? [72, -12] : [-austin[0], -15]);
    const path = geoPath(projection, ctx);
    const graticule = geoGraticule10();
    const fontFamily = getComputedStyle(el).fontFamily;
    let frame = 0;
    let cancelled = false;

    const draw = (land: GeoJSON.Feature | GeoJSON.FeatureCollection, time: number) => {
      ctx.clearRect(0, 0, size, size);

      const glow = ctx.createRadialGradient(c, c, r * 0.96, c, c, c);
      glow.addColorStop(0, 'rgba(255, 255, 255, 0.45)');
      glow.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, size, size);

      const ocean = ctx.createRadialGradient(c + r * 0.15, c - r * 0.2, 0, c, c, r);
      ocean.addColorStop(0, '#74bdee');
      ocean.addColorStop(0.55, '#2f7fd0');
      ocean.addColorStop(1, '#1b55a6');
      ctx.beginPath();
      path({ type: 'Sphere' });
      ctx.fillStyle = ocean;
      ctx.fill();

      ctx.beginPath();
      path(graticule);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.lineWidth = size / 500;
      ctx.stroke();

      ctx.beginPath();
      path(land);
      ctx.fillStyle = '#5fae4e';
      ctx.fill();
      ctx.strokeStyle = '#4c9741';
      ctx.stroke();

      // Darken toward the limb so the disc reads as a sphere.
      const shade = ctx.createRadialGradient(c, c, r * 0.6, c, c, r);
      shade.addColorStop(0, 'rgba(10, 30, 80, 0)');
      shade.addColorStop(1, 'rgba(10, 30, 80, 0.28)');
      ctx.beginPath();
      path({ type: 'Sphere' });
      ctx.fillStyle = shade;
      ctx.fill();

      if (!connections) return;
      const [lambda, phi] = projection.rotate();
      const visible = (p: [number, number]) => geoDistance(p, [-lambda, -phi]) < Math.PI / 2;

      ctx.beginPath();
      for (const origin of origins) path({ type: 'LineString', coordinates: [origin, austin] });
      ctx.strokeStyle = 'rgba(255, 246, 205, 0.6)';
      ctx.lineWidth = size / 450;
      ctx.stroke();

      const dot = size / 70;
      for (const origin of origins.filter(visible)) {
        const [x, y] = projection(origin)!;
        const halo = ctx.createRadialGradient(x, y, 0, x, y, dot);
        halo.addColorStop(0, 'rgba(255, 250, 220, 1)');
        halo.addColorStop(0.3, 'rgba(255, 236, 150, 0.7)');
        halo.addColorStop(1, 'rgba(255, 236, 150, 0)');
        ctx.fillStyle = halo;
        ctx.fillRect(x - dot, y - dot, dot * 2, dot * 2);
      }

      // Travelers: a soft light per arc, each on its own schedule, fading in as it leaves and out as it lands.
      if (travel) {
        const glowSize = size / 90;
        routes.forEach((route, i) => {
          const t = (time / TRIP + i * 0.37) % 1;
          const point = route(t);
          if (!visible(point)) return;
          const [x, y] = projection(point)!;
          const alpha = Math.sin(Math.PI * t) * 0.9;
          const light = ctx.createRadialGradient(x, y, 0, x, y, glowSize);
          light.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
          light.addColorStop(0.35, `rgba(255, 214, 238, ${alpha * 0.7})`);
          light.addColorStop(1, 'rgba(255, 214, 238, 0)');
          ctx.fillStyle = light;
          ctx.fillRect(x - glowSize, y - glowSize, glowSize * 2, glowSize * 2);
        });
      }

      // The Austin pin: a teardrop whose tip sits on the city, with a label beside it.
      const [x, y] = projection(austin)!;
      const head = size / 42;
      const cy = y - head * 2.3;
      ctx.beginPath();
      ctx.arc(x, cy, head, Math.PI * 0.85, Math.PI * 0.15);
      ctx.lineTo(x, y);
      ctx.closePath();
      ctx.fillStyle = palette.pink;
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = size / 250;
      ctx.lineJoin = 'round';
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, cy, head * 0.4, 0, Math.PI * 2);
      ctx.fillStyle = '#fff';
      ctx.fill();

      ctx.font = `700 ${size / 34}px ${fontFamily}`;
      ctx.textBaseline = 'middle';
      ctx.strokeStyle = 'rgba(43, 37, 32, 0.75)';
      ctx.lineWidth = size / 160;
      ctx.strokeText('AUSTIN', x + head * 0.9, y - head * 0.2);
      ctx.fillStyle = '#fff';
      ctx.fillText('AUSTIN', x + head * 0.9, y - head * 0.2);
    };

    import('world-atlas/land-110m.json').then(({ default: world }) => {
      if (cancelled) return;
      const topology = world as unknown as Topology;
      const land = feature(topology, topology.objects.land);
      const tick = (time: number) => {
        draw(land, time);
        if (spin) {
          const [lambda, phi] = projection.rotate();
          projection.rotate([lambda + 0.2, phi]);
        }
        if (spin || travel) frame = requestAnimationFrame(tick);
      };
      tick(performance.now());
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, [connections]);

  return <canvas ref={canvas} aria-hidden className={cn('aspect-square w-full', className)} />;
}
