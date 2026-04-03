

// import { useEffect, useRef } from "react";

// // ── Blinkit palette glowing dot colors ──────────────────────────────
// const COLORS = [
//   "rgba(248, 201, 2,",    // Blinkit yellow
//   "rgba(12, 131, 31,",    // Blinkit green
//   "rgba(255, 255, 255,",  // white
//   "rgba(255, 220, 50,",   // warm yellow
//   "rgba(80, 200, 100,",   // light green
//   "rgba(255, 180, 0,",    // amber
// ];

// function randomBetween(a, b) {
//   return a + Math.random() * (b - a);
// }

// function createParticle(w, h) {
//   const color = COLORS[Math.floor(Math.random() * COLORS.length)];
//   return {
//     x:      randomBetween(0, w),
//     y:      randomBetween(0, h),
//     vx:     randomBetween(-0.4, 0.4),
//     vy:     randomBetween(-0.4, 0.4),
//     radius: randomBetween(2, 5),
//     color,
//     alpha:  randomBetween(0.5, 1),
//     // each dot pulses in opacity
//     pulseSpeed: randomBetween(0.005, 0.02),
//     pulseDir:   Math.random() > 0.5 ? 1 : -1,
//   };
// }

// const PARTICLE_COUNT  = 80;   // number of dots
// const CONNECTION_DIST = 120;  // px — max distance to draw connecting line

// function ParticleBackground() {
//   const canvasRef = useRef(null);

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     const ctx    = canvas.getContext("2d");
//     let animId;
//     let particles = [];

//     // ── Size canvas to full window ──────────────────────────────────
//     const resize = () => {
//       canvas.width  = window.innerWidth;
//       canvas.height = window.innerHeight;
//     };
//     resize();
//     window.addEventListener("resize", resize);

//     // ── Spawn particles ─────────────────────────────────────────────
//     for (let i = 0; i < PARTICLE_COUNT; i++) {
//       particles.push(createParticle(canvas.width, canvas.height));
//     }

//     // ── Animation loop ──────────────────────────────────────────────
//     const draw = () => {
//       ctx.clearRect(0, 0, canvas.width, canvas.height);

//       // 1. Update + draw each dot
//       particles.forEach((p) => {
//         // Move
//         p.x += p.vx;
//         p.y += p.vy;

//         // Wrap around edges
//         if (p.x < 0)             p.x = canvas.width;
//         if (p.x > canvas.width)  p.x = 0;
//         if (p.y < 0)             p.y = canvas.height;
//         if (p.y > canvas.height) p.y = 0;

//         // Pulse alpha
//         p.alpha += p.pulseSpeed * p.pulseDir;
//         if (p.alpha >= 1)   { p.alpha = 1;   p.pulseDir = -1; }
//         if (p.alpha <= 0.2) { p.alpha = 0.2; p.pulseDir =  1; }

//         // Draw glowing dot — outer glow
//         const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 4);
//         glow.addColorStop(0,   `${p.color}${p.alpha})`);
//         glow.addColorStop(0.4, `${p.color}${p.alpha * 0.4})`);
//         glow.addColorStop(1,   `${p.color}0)`);

//         ctx.beginPath();
//         ctx.arc(p.x, p.y, p.radius * 4, 0, Math.PI * 2);
//         ctx.fillStyle = glow;
//         ctx.fill();

//         // Draw solid core dot
//         ctx.beginPath();
//         ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
//         ctx.fillStyle = `${p.color}${p.alpha})`;
//         ctx.fill();
//       });

//       // 2. Draw connecting lines between close particles
//       for (let i = 0; i < particles.length; i++) {
//         for (let j = i + 1; j < particles.length; j++) {
//           const a = particles[i];
//           const b = particles[j];
//           const dx = a.x - b.x;
//           const dy = a.y - b.y;
//           const dist = Math.sqrt(dx * dx + dy * dy);

//           if (dist < CONNECTION_DIST) {
//             const lineAlpha = (1 - dist / CONNECTION_DIST) * 0.25;
//             ctx.beginPath();
//             ctx.moveTo(a.x, a.y);
//             ctx.lineTo(b.x, b.y);
//             ctx.strokeStyle = `rgba(248, 201, 2, ${lineAlpha})`;
//             ctx.lineWidth = 0.8;
//             ctx.stroke();
//           }
//         }
//       }

//       animId = requestAnimationFrame(draw);
//     };

//     draw();

//     // ── Cleanup on unmount ──────────────────────────────────────────
//     return () => {
//       cancelAnimationFrame(animId);
//       window.removeEventListener("resize", resize);
//     };
//   }, []);

//   return (
//     <canvas
//       ref={canvasRef}
//       style={{
//         position: "fixed",
//         top: 0,
//         left: 0,
//         width: "100%",
//         height: "100%",
//         pointerEvents: "none",   // clicks pass through to content below
//         zIndex: 0,
//       }}
//     />
//   );
// }

// export default ParticleBackground;






// ------------------------
// import { useEffect, useRef } from "react";

// // ── World map lat/lon coordinates → canvas x/y (Mercator projection) ──
// function latLonToXY(lat, lon, w, h) {
//   const x = (lon + 180) / 360 * w;
//   const latRad = (lat * Math.PI) / 180;
//   const mercN = Math.log(Math.tan(Math.PI / 4 + latRad / 2));
//   const y = h / 2 - (mercN * h) / (2 * Math.PI);
//   return { x, y };
// }

// // Major world cities as the "node" points
// const CITIES = [
//   { name: "New York",     lat: 40.71,  lon: -74.01 },
//   { name: "London",       lat: 51.51,  lon: -0.13  },
//   { name: "Paris",        lat: 48.85,  lon: 2.35   },
//   { name: "Berlin",       lat: 52.52,  lon: 13.40  },
//   { name: "Moscow",       lat: 55.75,  lon: 37.62  },
//   { name: "Dubai",        lat: 25.20,  lon: 55.27  },
//   { name: "Mumbai",       lat: 19.08,  lon: 72.88  },
//   { name: "Delhi",        lat: 28.61,  lon: 77.21  },
//   { name: "Beijing",      lat: 39.91,  lon: 116.39 },
//   { name: "Shanghai",     lat: 31.23,  lon: 121.47 },
//   { name: "Tokyo",        lat: 35.69,  lon: 139.69 },
//   { name: "Seoul",        lat: 37.57,  lon: 126.98 },
//   { name: "Singapore",    lat: 1.35,   lon: 103.82 },
//   { name: "Sydney",       lat: -33.87, lon: 151.21 },
//   { name: "São Paulo",    lat: -23.55, lon: -46.63 },
//   { name: "Mexico City",  lat: 19.43,  lon: -99.13 },
//   { name: "Los Angeles",  lat: 34.05,  lon: -118.24},
//   { name: "Chicago",      lat: 41.88,  lon: -87.63 },
//   { name: "Toronto",      lat: 43.65,  lon: -79.38 },
//   { name: "Cairo",        lat: 30.04,  lon: 31.24  },
//   { name: "Lagos",        lat: 6.52,   lon: 3.38   },
//   { name: "Nairobi",      lat: -1.29,  lon: 36.82  },
//   { name: "Johannesburg", lat: -26.20, lon: 28.04  },
//   { name: "Istanbul",     lat: 41.01,  lon: 28.95  },
//   { name: "Tehran",       lat: 35.69,  lon: 51.39  },
//   { name: "Karachi",      lat: 24.86,  lon: 67.01  },
//   { name: "Bangkok",      lat: 13.75,  lon: 100.52 },
//   { name: "Jakarta",      lat: -6.21,  lon: 106.85 },
//   { name: "Manila",       lat: 14.60,  lon: 120.98 },
//   { name: "Bogotá",       lat: 4.71,   lon: -74.07 },
//   { name: "Lima",         lat: -12.05, lon: -77.04 },
//   { name: "Buenos Aires", lat: -34.61, lon: -58.38 },
//   { name: "Madrid",       lat: 40.42,  lon: -3.70  },
//   { name: "Rome",         lat: 41.90,  lon: 12.50  },
//   { name: "Amsterdam",    lat: 52.37,  lon: 4.90   },
//   { name: "Stockholm",    lat: 59.33,  lon: 18.07  },
//   { name: "Oslo",         lat: 59.91,  lon: 10.75  },
//   { name: "Warsaw",       lat: 52.23,  lon: 21.01  },
//   { name: "Riyadh",       lat: 24.69,  lon: 46.72  },
//   { name: "Kuala Lumpur", lat: 3.14,   lon: 101.69 },
// ];

// // Connections between cities (pairs of city name)
// const CONNECTIONS = [
//   ["New York","London"],["New York","Toronto"],["New York","Chicago"],
//   ["New York","Mexico City"],["New York","Bogotá"],["New York","Buenos Aires"],
//   ["London","Paris"],["London","Amsterdam"],["London","Madrid"],
//   ["London","Berlin"],["London","Istanbul"],["London","Lagos"],
//   ["Paris","Rome"],["Paris","Madrid"],["Paris","Berlin"],
//   ["Berlin","Warsaw"],["Berlin","Stockholm"],["Berlin","Moscow"],
//   ["Moscow","Tehran"],["Moscow","Beijing"],["Moscow","Istanbul"],
//   ["Istanbul","Cairo"],["Istanbul","Dubai"],["Istanbul","Riyadh"],
//   ["Cairo","Nairobi"],["Cairo","Lagos"],["Nairobi","Johannesburg"],
//   ["Dubai","Mumbai"],["Dubai","Karachi"],["Dubai","Riyadh"],
//   ["Mumbai","Delhi"],["Mumbai","Bangkok"],["Mumbai","Singapore"],
//   ["Delhi","Beijing"],["Delhi","Karachi"],
//   ["Beijing","Shanghai"],["Beijing","Seoul"],["Beijing","Tokyo"],
//   ["Shanghai","Tokyo"],["Shanghai","Manila"],
//   ["Tokyo","Seoul"],["Tokyo","Sydney"],
//   ["Singapore","Jakarta"],["Singapore","Bangkok"],["Singapore","Manila"],
//   ["Sydney","Jakarta"],["Los Angeles","Tokyo"],["Los Angeles","Chicago"],
//   ["Los Angeles","Mexico City"],["Los Angeles","São Paulo"],
//   ["São Paulo","Buenos Aires"],["São Paulo","Lima"],["Lima","Bogotá"],
//   ["Oslo","Stockholm"],["Stockholm","Warsaw"],
//   ["Madrid","Bogotá"],["Kuala Lumpur","Singapore"],
//   ["Bangkok","Kuala Lumpur"],["Seoul","Manila"],
// ];

// // Heartbeat pulse colours in Blinkit palette
// const PULSE_COLORS = [
//   { r: 248, g: 201, b: 2   },  // yellow
//   { r: 12,  g: 131, b: 31  },  // green
//   { r: 255, g: 255, b: 255 },  // white
// ];

// function ParticleBackground() {
//   const canvasRef = useRef(null);

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     const ctx = canvas.getContext("2d");
//     let animId;

//     // ── Resize ──────────────────────────────────────────────────────
//     const resize = () => {
//       canvas.width  = window.innerWidth;
//       canvas.height = window.innerHeight;
//     };
//     resize();
//     window.addEventListener("resize", resize);

//     // ── Build node positions ─────────────────────────────────────────
//     const getNodes = () =>
//       CITIES.map((c) => ({
//         ...c,
//         ...latLonToXY(c.lat, c.lon, canvas.width, canvas.height),
//         pulsePhase: Math.random() * Math.PI * 2,
//         pulseSpeed: 0.03 + Math.random() * 0.02,
//       }));

//     let nodes = getNodes();

//     // ── Build edge list from city names ──────────────────────────────
//     const getEdges = () =>
//       CONNECTIONS.map(([a, b]) => ({
//         from: nodes.findIndex((n) => n.name === a),
//         to:   nodes.findIndex((n) => n.name === b),
//       })).filter((e) => e.from !== -1 && e.to !== -1);

//     let edges = getEdges();

//     // ── Travelling pulses (heartbeat dots on edges) ──────────────────
//     // Each pulse travels along one edge from 0→1, then dies.
//     let pulses = [];
//     let lastPulseTime = 0;
//     const PULSE_INTERVAL = 120; // ms between new pulses

//     const spawnPulse = (now) => {
//       const edge = edges[Math.floor(Math.random() * edges.length)];
//       const col  = PULSE_COLORS[Math.floor(Math.random() * PULSE_COLORS.length)];
//       pulses.push({
//         edgeIdx:  edges.indexOf(edge),
//         from:     edge.from,
//         to:       edge.to,
//         t:        0,            // 0 = start node, 1 = end node
//         speed:    0.004 + Math.random() * 0.006,
//         col,
//         born:     now,
//       });
//     };

//     // ── Main draw loop ───────────────────────────────────────────────
//     let prev = 0;
//     const draw = (now) => {
//       ctx.clearRect(0, 0, canvas.width, canvas.height);

//       // Recalculate positions on resize
//       nodes = getNodes();
//       edges = getEdges();

//       // ── 1. Draw edges ────────────────────────────────────────────
//       edges.forEach(({ from, to }) => {
//         const a = nodes[from];
//         const b = nodes[to];
//         if (!a || !b) return;

//         ctx.beginPath();
//         ctx.moveTo(a.x, a.y);
//         ctx.lineTo(b.x, b.y);
//         ctx.strokeStyle = "rgba(248,201,2,0.12)";
//         ctx.lineWidth = 0.8;
//         ctx.stroke();
//       });

//       // ── 2. Draw city nodes ───────────────────────────────────────
//       nodes.forEach((n) => {
//         n.pulsePhase += n.pulseSpeed;
//         const breathe = 0.6 + 0.4 * Math.sin(n.pulsePhase);

//         // Outer glow
//         const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, 10);
//         g.addColorStop(0,   `rgba(248,201,2,${0.5 * breathe})`);
//         g.addColorStop(0.5, `rgba(12,131,31,${0.2 * breathe})`);
//         g.addColorStop(1,   "rgba(0,0,0,0)");
//         ctx.beginPath();
//         ctx.arc(n.x, n.y, 10, 0, Math.PI * 2);
//         ctx.fillStyle = g;
//         ctx.fill();

//         // Core dot
//         ctx.beginPath();
//         ctx.arc(n.x, n.y, 2.5, 0, Math.PI * 2);
//         ctx.fillStyle = `rgba(248,201,2,${0.8 * breathe})`;
//         ctx.fill();
//       });

//       // ── 3. Spawn new pulse ───────────────────────────────────────
//       if (now - lastPulseTime > PULSE_INTERVAL) {
//         spawnPulse(now);
//         // spawn 2–3 at a time for density
//         if (Math.random() > 0.5) spawnPulse(now);
//         lastPulseTime = now;
//       }

//       // ── 4. Draw & advance travelling pulses (heartbeat) ──────────
//       pulses = pulses.filter((p) => p.t <= 1);
//       pulses.forEach((p) => {
//         const a = nodes[p.from];
//         const b = nodes[p.to];
//         if (!a || !b) return;

//         p.t += p.speed;

//         const x = a.x + (b.x - a.x) * p.t;
//         const y = a.y + (b.y - a.y) * p.t;
//         const { r, g: gv, b: bv } = p.col;

//         // Trailing tail — draw 8 fading dots behind the pulse head
//         for (let i = 8; i >= 0; i--) {
//           const tailT = Math.max(0, p.t - i * 0.018);
//           const tx = a.x + (b.x - a.x) * tailT;
//           const ty = a.y + (b.y - a.y) * tailT;
//           const alpha = ((8 - i) / 8) * 0.8;
//           const radius = 1.5 + (8 - i) * 0.3;
//           ctx.beginPath();
//           ctx.arc(tx, ty, radius, 0, Math.PI * 2);
//           ctx.fillStyle = `rgba(${r},${gv},${bv},${alpha})`;
//           ctx.fill();
//         }

//         // Pulse head glow
//         const headGlow = ctx.createRadialGradient(x, y, 0, x, y, 8);
//         headGlow.addColorStop(0,   `rgba(${r},${gv},${bv},1)`);
//         headGlow.addColorStop(0.5, `rgba(${r},${gv},${bv},0.4)`);
//         headGlow.addColorStop(1,   `rgba(${r},${gv},${bv},0)`);
//         ctx.beginPath();
//         ctx.arc(x, y, 8, 0, Math.PI * 2);
//         ctx.fillStyle = headGlow;
//         ctx.fill();

//         // Solid bright head
//         ctx.beginPath();
//         ctx.arc(x, y, 2.5, 0, Math.PI * 2);
//         ctx.fillStyle = `rgba(${r},${gv},${bv},1)`;
//         ctx.fill();
//       });

//       prev = now;
//       animId = requestAnimationFrame(draw);
//     };

//     animId = requestAnimationFrame(draw);

//     return () => {
//       cancelAnimationFrame(animId);
//       window.removeEventListener("resize", resize);
//     };
//   }, []);

//   return (
//     <canvas
//       ref={canvasRef}
//       style={{
//         position: "fixed",
//         top: 0, left: 0,
//         width: "100%", height: "100%",
//         pointerEvents: "none",
//         zIndex: 0,
//       }}
//     />
//   );
// }

// export default ParticleBackground;



// -------------------------
// a speshre conversion animation

// import { useEffect, useRef } from "react";

// const POINT_COUNT = 180;
// const CONNECTION_DIST = 55; // max distance to draw a line between dots

// // ── Generate evenly distributed points on a SPHERE ──────────────────
// function spherePoints(n, radius) {
//   const pts = [];
//   const goldenAngle = Math.PI * (3 - Math.sqrt(5));
//   for (let i = 0; i < n; i++) {
//     const y = 1 - (i / (n - 1)) * 2;
//     const r = Math.sqrt(1 - y * y);
//     const theta = goldenAngle * i;
//     pts.push({
//       x: Math.cos(theta) * r * radius,
//       y: y * radius,
//       z: Math.sin(theta) * r * radius,
//     });
//   }
//   return pts;
// }

// ── Generate points on a CUBE surface ───────────────────────────────
// function cubePoints(n, size) {
//   const pts = [];
//   const half = size / 2;
//   const perFace = Math.ceil(n / 6);
//   const faces = [
//     (u, v) => ({ x: half,  y: u, z: v }),
//     (u, v) => ({ x: -half, y: u, z: v }),
//     (u, v) => ({ x: u, y: half,  z: v }),
//     (u, v) => ({ x: u, y: -half, z: v }),
//     (u, v) => ({ x: u, y: v, z: half  }),
//     (u, v) => ({ x: u, y: v, z: -half }),
//   ];
//   for (const face of faces) {
//     for (let i = 0; i < perFace && pts.length < n; i++) {
//       const u = (Math.random() - 0.5) * size;
//       const v = (Math.random() - 0.5) * size;
//       pts.push(face(u, v));
//     }
//   }
//   return pts;
// }

// // ── Lerp between two point arrays ───────────────────────────────────
// function lerpPoints(a, b, t) {
//   return a.map((p, i) => ({
//     x: p.x + (b[i].x - p.x) * t,
//     y: p.y + (b[i].y - p.y) * t,
//     z: p.z + (b[i].z - p.z) * t,
//   }));
// }

// // ── Simple easing ────────────────────────────────────────────────────
// function easeInOut(t) {
//   return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
// }

// // ── Project 3D → 2D with perspective ────────────────────────────────
// function project(x, y, z, cx, cy, fov) {
//   const perspective = fov / (fov + z);
//   return {
//     sx: cx + x * perspective,
//     sy: cy + y * perspective,
//     scale: perspective,
//   };
// }

// function ParticleBackground() {
//   const canvasRef = useRef(null);

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     const ctx = canvas.getContext("2d");
//     let animId;

//     const resize = () => {
//       canvas.width  = window.innerWidth;
//       canvas.height = window.innerHeight;
//     };
//     resize();
//     window.addEventListener("resize", resize);

//     const RADIUS = 110;

//     // Pre-generate both shapes once
//     let spherePts = spherePoints(POINT_COUNT, RADIUS);
//     let cubePts   = cubePoints(POINT_COUNT, RADIUS * 1.6);

//     // ── State ────────────────────────────────────────────────────────
//     let rotX = 0, rotY = 0;               // current rotation angles
//     const ROT_SPEED_X = 0.0018;
//     const ROT_SPEED_Y = 0.0025;

//     // Centre position drifts slowly across screen
//     let driftX = 0, driftY = 0;
//     let driftVX = 0.18, driftVY = 0.12;   // pixels per frame

//     // Morph: 0=sphere fully, 1=cube fully
//     let morphT     = 0;
//     let morphDir   = 1;             // 1 = sphere→cube, -1 = cube→sphere
//     const MORPH_SPEED = 0.0018;     // how fast morphing happens
//     const HOLD_FRAMES = 180;        // frames to hold at each extreme
//     let holdCounter = 0;
//     let holding = false;

//     const draw = () => {
//       ctx.clearRect(0, 0, canvas.width, canvas.height);

//       // ── Update drift ─────────────────────────────────────────────
//       driftX += driftVX;
//       driftY += driftVY;
//       const margin = 160;
//       if (driftX > canvas.width  - margin || driftX < margin) driftVX *= -1;
//       if (driftY > canvas.height - margin || driftY < margin) driftVY *= -1;

//       const cx = canvas.width  / 2 + driftX - canvas.width  / 2;  // starts centred
//       const cy = canvas.height / 2 + driftY - canvas.height / 2;

//       // Actually we start centred and drift from there
//       const centerX = Math.max(margin, Math.min(canvas.width  - margin, canvas.width  / 2 + (driftX - canvas.width  / 2) * 0.3));
//       const centerY = Math.max(margin, Math.min(canvas.height - margin, canvas.height / 2 + (driftY - canvas.height / 2) * 0.3));

//       // ── Update morph ─────────────────────────────────────────────
//       if (holding) {
//         holdCounter++;
//         if (holdCounter >= HOLD_FRAMES) {
//           holding = false;
//           holdCounter = 0;
//           morphDir *= -1;
//         }
//       } else {
//         morphT += MORPH_SPEED * morphDir;
//         if (morphT >= 1) { morphT = 1; holding = true; }
//         if (morphT <= 0) { morphT = 0; holding = true; }
//       }

//       const eased = easeInOut(morphT);
//       const pts3D = lerpPoints(spherePts, cubePts, eased);

//       // ── Rotate all points ─────────────────────────────────────────
//       rotX += ROT_SPEED_X;
//       rotY += ROT_SPEED_Y;

//       const cosX = Math.cos(rotX), sinX = Math.sin(rotX);
//       const cosY = Math.cos(rotY), sinY = Math.sin(rotY);

//       const rotated = pts3D.map(({ x, y, z }) => {
//         // Rotate around Y axis
//         const x1 = x * cosY - z * sinY;
//         const z1 = x * sinY + z * cosY;
//         // Rotate around X axis
//         const y2 = y * cosX - z1 * sinX;
//         const z2 = y * sinX + z1 * cosX;
//         return { x: x1, y: y2, z: z2 };
//       });

//       const FOV = 350;

//       // Project to 2D
//       const projected = rotated.map(({ x, y, z }) =>
//         project(x, y, z, centerX, centerY, FOV)
//       );

//       // ── Draw connecting lines between nearby points ───────────────
//       for (let i = 0; i < projected.length; i++) {
//         for (let j = i + 1; j < projected.length; j++) {
//           const pi = projected[i];
//           const pj = projected[j];
//           const dx = pi.sx - pj.sx;
//           const dy = pi.sy - pj.sy;
//           const dist = Math.sqrt(dx * dx + dy * dy);

//           if (dist < CONNECTION_DIST) {
//             const alpha = (1 - dist / CONNECTION_DIST) * 0.35;
//             // Colour shifts yellow→green as morphT goes 0→1
//             const r = Math.round(248 - eased * 236);   // 248→12
//             const g = Math.round(201 + eased * (131 - 201) * -1); // stay greenish
//             const gv = Math.round(100 + eased * 131);
//             ctx.beginPath();
//             ctx.moveTo(pi.sx, pi.sy);
//             ctx.lineTo(pj.sx, pj.sy);
//             ctx.strokeStyle = `rgba(${r},${gv},2,${alpha})`;
//             ctx.lineWidth = 0.6;
//             ctx.stroke();
//           }
//         }
//       }

//       // ── Draw dots ─────────────────────────────────────────────────
//       projected.forEach(({ sx, sy, scale }) => {
//         const dotR  = Math.max(0.8, 2.2 * scale);
//         const glowR = dotR * 5;

//         // Glow halo
//         const glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, glowR);
//         // Colour shifts from yellow (sphere) to green (cube)
//         const yr = Math.round(248 * (1 - eased) + 12  * eased);
//         const yg = Math.round(201 * (1 - eased) + 131 * eased);
//         glow.addColorStop(0,   `rgba(${yr},${yg},2,${0.6 * scale})`);
//         glow.addColorStop(0.4, `rgba(${yr},${yg},2,${0.15 * scale})`);
//         glow.addColorStop(1,   "rgba(0,0,0,0)");

//         ctx.beginPath();
//         ctx.arc(sx, sy, glowR, 0, Math.PI * 2);
//         ctx.fillStyle = glow;
//         ctx.fill();

//         // Core dot
//         ctx.beginPath();
//         ctx.arc(sx, sy, dotR, 0, Math.PI * 2);
//         ctx.fillStyle = `rgba(${yr},${yg},2,${0.9 * scale})`;
//         ctx.fill();
//       });

//       animId = requestAnimationFrame(draw);
//     };

//     // Initialise drift from centre
//     driftX = canvas.width  / 2;
//     driftY = canvas.height / 2;

//     animId = requestAnimationFrame(draw);
//     return () => {
//       cancelAnimationFrame(animId);
//       window.removeEventListener("resize", resize);
//     };
//   }, []);

//   return (
//     <canvas
//       ref={canvasRef}
//       style={{
//         position: "fixed",
//         top: 0, left: 0,
//         width: "100%", height: "100%",
//         pointerEvents: "none",
//         zIndex: 0,
//       }}
//     />
//   );
// }

// export default ParticleBackground;


// ------------------------------
// import { useEffect, useRef } from "react";

// const POINT_COUNT = 180;
// const CONNECTION_DIST = 55; // max distance to draw a line between dots

// // ── Generate evenly distributed points on a SPHERE ──────────────────
// function spherePoints(n, radius) {
//   const pts = [];
//   const goldenAngle = Math.PI * (3 - Math.sqrt(5));
//   for (let i = 0; i < n; i++) {
//     const y = 1 - (i / (n - 1)) * 2;
//     const r = Math.sqrt(1 - y * y);
//     const theta = goldenAngle * i;
//     pts.push({
//       x: Math.cos(theta) * r * radius,
//       y: y * radius,
//       z: Math.sin(theta) * r * radius,
//     });
//   }
//   return pts;
// }

// // ── Generate points on a CUBE surface ───────────────────────────────
// function cubePoints(n, size) {
//   const pts = [];
//   const half = size / 2;
//   const perFace = Math.ceil(n / 6);
//   const faces = [
//     (u, v) => ({ x: half,  y: u, z: v }),
//     (u, v) => ({ x: -half, y: u, z: v }),
//     (u, v) => ({ x: u, y: half,  z: v }),
//     (u, v) => ({ x: u, y: -half, z: v }),
//     (u, v) => ({ x: u, y: v, z: half  }),
//     (u, v) => ({ x: u, y: v, z: -half }),
//   ];
//   for (const face of faces) {
//     for (let i = 0; i < perFace && pts.length < n; i++) {
//       const u = (Math.random() - 0.5) * size;
//       const v = (Math.random() - 0.5) * size;
//       pts.push(face(u, v));
//     }
//   }
//   return pts;
// }

// // ── Lerp between two point arrays ───────────────────────────────────
// function lerpPoints(a, b, t) {
//   return a.map((p, i) => ({
//     x: p.x + (b[i].x - p.x) * t,
//     y: p.y + (b[i].y - p.y) * t,
//     z: p.z + (b[i].z - p.z) * t,
//   }));
// }

// // ── Simple easing ────────────────────────────────────────────────────
// function easeInOut(t) {
//   return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
// }

// // ── Project 3D → 2D with perspective ────────────────────────────────
// function project(x, y, z, cx, cy, fov) {
//   const perspective = fov / (fov + z);
//   return {
//     sx: cx + x * perspective,
//     sy: cy + y * perspective,
//     scale: perspective,
//   };
// }

// function ParticleBackground() {
//   const canvasRef = useRef(null);

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     const ctx = canvas.getContext("2d");
//     let animId;

//     const resize = () => {
//       canvas.width  = window.innerWidth;
//       canvas.height = window.innerHeight;
//     };
//     resize();
//     window.addEventListener("resize", resize);

//     const RADIUS = 110;

//     // Pre-generate both shapes once
//     let spherePts = spherePoints(POINT_COUNT, RADIUS);
//     let cubePts   = cubePoints(POINT_COUNT, RADIUS * 1.6);

//     // ── State ────────────────────────────────────────────────────────
//     let rotX = 0, rotY = 0;
//     const ROT_SPEED_X = 0.0018;
//     const ROT_SPEED_Y = 0.0025;

//     const MARGIN = 160; // keep structure this far from edges

//     // Start at centre, move in a random diagonal direction
//     let driftX = canvas.width  / 2;
//     let driftY = canvas.height / 2;
//     // Random initial direction, normalised to a gentle speed
//     const BASE_SPEED = 0.55;
//     let angle = Math.random() * Math.PI * 2;
//     let driftVX = Math.cos(angle) * BASE_SPEED;
//     let driftVY = Math.sin(angle) * BASE_SPEED;

//     // Morph: 0=sphere fully, 1=cube fully
//     let morphT     = 0;
//     let morphDir   = 1;             // 1 = sphere→cube, -1 = cube→sphere
//     const MORPH_SPEED = 0.0018;     // how fast morphing happens
//     const HOLD_FRAMES = 180;        // frames to hold at each extreme
//     let holdCounter = 0;
//     let holding = false;

//     const draw = () => {
//       ctx.clearRect(0, 0, canvas.width, canvas.height);

//       // ── Update drift — true bouncing ball across full page ──────────
//       driftX += driftVX;
//       driftY += driftVY;

//       // Bounce off all four walls cleanly
//       if (driftX >= canvas.width  - MARGIN) { driftX = canvas.width  - MARGIN; driftVX = -Math.abs(driftVX); }
//       if (driftX <= MARGIN)                  { driftX = MARGIN;                 driftVX =  Math.abs(driftVX); }
//       if (driftY >= canvas.height - MARGIN)  { driftY = canvas.height - MARGIN; driftVY = -Math.abs(driftVY); }
//       if (driftY <= MARGIN)                  { driftY = MARGIN;                 driftVY =  Math.abs(driftVY); }

//       const centerX = driftX;
//       const centerY = driftY;

//       // ── Update morph ─────────────────────────────────────────────
//       if (holding) {
//         holdCounter++;
//         if (holdCounter >= HOLD_FRAMES) {
//           holding = false;
//           holdCounter = 0;
//           morphDir *= -1;
//         }
//       } else {
//         morphT += MORPH_SPEED * morphDir;
//         if (morphT >= 1) { morphT = 1; holding = true; }
//         if (morphT <= 0) { morphT = 0; holding = true; }
//       }

//       const eased = easeInOut(morphT);
//       const pts3D = lerpPoints(spherePts, cubePts, eased);

//       // ── Rotate all points ─────────────────────────────────────────
//       rotX += ROT_SPEED_X;
//       rotY += ROT_SPEED_Y;

//       const cosX = Math.cos(rotX), sinX = Math.sin(rotX);
//       const cosY = Math.cos(rotY), sinY = Math.sin(rotY);

//       const rotated = pts3D.map(({ x, y, z }) => {
//         // Rotate around Y axis
//         const x1 = x * cosY - z * sinY;
//         const z1 = x * sinY + z * cosY;
//         // Rotate around X axis
//         const y2 = y * cosX - z1 * sinX;
//         const z2 = y * sinX + z1 * cosX;
//         return { x: x1, y: y2, z: z2 };
//       });

//       const FOV = 350;

//       // Project to 2D
//       const projected = rotated.map(({ x, y, z }) =>
//         project(x, y, z, centerX, centerY, FOV)
//       );

//       // ── Draw connecting lines between nearby points ───────────────
//       for (let i = 0; i < projected.length; i++) {
//         for (let j = i + 1; j < projected.length; j++) {
//           const pi = projected[i];
//           const pj = projected[j];
//           const dx = pi.sx - pj.sx;
//           const dy = pi.sy - pj.sy;
//           const dist = Math.sqrt(dx * dx + dy * dy);

//           if (dist < CONNECTION_DIST) {
//             const alpha = (1 - dist / CONNECTION_DIST) * 0.35;
//             // Colour shifts yellow→green as morphT goes 0→1
//             const r = Math.round(248 - eased * 236);   // 248→12
//             const g = Math.round(201 + eased * (131 - 201) * -1); // stay greenish
//             const gv = Math.round(100 + eased * 131);
//             ctx.beginPath();
//             ctx.moveTo(pi.sx, pi.sy);
//             ctx.lineTo(pj.sx, pj.sy);
//             ctx.strokeStyle = `rgba(${r},${gv},2,${alpha})`;
//             ctx.lineWidth = 0.6;
//             ctx.stroke();
//           }
//         }
//       }

//       // ── Draw dots ─────────────────────────────────────────────────
//       projected.forEach(({ sx, sy, scale }) => {
//         const dotR  = Math.max(0.8, 2.2 * scale);
//         const glowR = dotR * 5;

//         // Glow halo
//         const glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, glowR);
//         // Colour shifts from yellow (sphere) to green (cube)
//         const yr = Math.round(248 * (1 - eased) + 12  * eased);
//         const yg = Math.round(201 * (1 - eased) + 131 * eased);
//         glow.addColorStop(0,   `rgba(${yr},${yg},2,${0.6 * scale})`);
//         glow.addColorStop(0.4, `rgba(${yr},${yg},2,${0.15 * scale})`);
//         glow.addColorStop(1,   "rgba(0,0,0,0)");

//         ctx.beginPath();
//         ctx.arc(sx, sy, glowR, 0, Math.PI * 2);
//         ctx.fillStyle = glow;
//         ctx.fill();

//         // Core dot
//         ctx.beginPath();
//         ctx.arc(sx, sy, dotR, 0, Math.PI * 2);
//         ctx.fillStyle = `rgba(${yr},${yg},2,${0.9 * scale})`;
//         ctx.fill();
//       });

//       animId = requestAnimationFrame(draw);
//     };

//     animId = requestAnimationFrame(draw);
//     return () => {
//       cancelAnimationFrame(animId);
//       window.removeEventListener("resize", resize);
//     };
//   }, []);

//   return (
//     <canvas
//       ref={canvasRef}
//       style={{
//         position: "fixed",
//         top: 0, left: 0,
//         width: "100%", height: "100%",
//         pointerEvents: "none",
//         zIndex: 0,
//       }}
//     />
//   );
// }

// export default ParticleBackground;



// ------------------------------------------------------------

// import { useEffect, useRef } from "react";

// const POINT_COUNT = 180;
// const CONNECTION_DIST = 55; // max distance to draw a line between dots

// // ── Generate evenly distributed points on a SPHERE ──────────────────
// function spherePoints(n, radius) {
//   const pts = [];
//   const goldenAngle = Math.PI * (3 - Math.sqrt(5));
//   for (let i = 0; i < n; i++) {
//     const y = 1 - (i / (n - 1)) * 2;
//     const r = Math.sqrt(1 - y * y);
//     const theta = goldenAngle * i;
//     pts.push({
//       x: Math.cos(theta) * r * radius,
//       y: y * radius,
//       z: Math.sin(theta) * r * radius,
//     });
//   }
//   return pts;
// }

// // ── Generate points on a CUBE surface ───────────────────────────────
// function cubePoints(n, size) {
//   const pts = [];
//   const half = size / 2;
//   const perFace = Math.ceil(n / 6);
//   const faces = [
//     (u, v) => ({ x: half,  y: u, z: v }),
//     (u, v) => ({ x: -half, y: u, z: v }),
//     (u, v) => ({ x: u, y: half,  z: v }),
//     (u, v) => ({ x: u, y: -half, z: v }),
//     (u, v) => ({ x: u, y: v, z: half  }),
//     (u, v) => ({ x: u, y: v, z: -half }),
//   ];
//   for (const face of faces) {
//     for (let i = 0; i < perFace && pts.length < n; i++) {
//       const u = (Math.random() - 0.5) * size;
//       const v = (Math.random() - 0.5) * size;
//       pts.push(face(u, v));
//     }
//   }
//   return pts;
// }

// // ── Lerp between two point arrays ───────────────────────────────────
// function lerpPoints(a, b, t) {
//   return a.map((p, i) => ({
//     x: p.x + (b[i].x - p.x) * t,
//     y: p.y + (b[i].y - p.y) * t,
//     z: p.z + (b[i].z - p.z) * t,
//   }));
// }

// // ── Simple easing ────────────────────────────────────────────────────
// function easeInOut(t) {
//   return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
// }

// // ── Project 3D → 2D with perspective ────────────────────────────────
// function project(x, y, z, cx, cy, fov) {
//   const perspective = fov / (fov + z);
//   return {
//     sx: cx + x * perspective,
//     sy: cy + y * perspective,
//     scale: perspective,
//   };
// }

// function ParticleBackground() {
//   const canvasRef = useRef(null);

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     const ctx = canvas.getContext("2d");
//     let animId;

//     const resize = () => {
//       canvas.width  = window.innerWidth;
//       canvas.height = window.innerHeight;
//     };
//     resize();
//     window.addEventListener("resize", resize);

//     const RADIUS = 110;

//     // Pre-generate both shapes once
//     let spherePts = spherePoints(POINT_COUNT, RADIUS);
//     let cubePts   = cubePoints(POINT_COUNT, RADIUS * 1.6);

//     // ── State ────────────────────────────────────────────────────────
//     let rotX = 0, rotY = 0;
//     const ROT_SPEED_X = 0.0018;
//     const ROT_SPEED_Y = 0.0025;

//     const MARGIN = 120; // distance from page edge

//     // ── Path: structure travels around the PERIMETER of the page ──
//     // We define waypoints at the 4 corners + midpoints of each side
//     // and interpolate smoothly between them.
//     //
//     //  TL ──── TM ──── TR
//     //  |                |
//     //  LM              RM
//     //  |                |
//     //  BL ──── BM ──── BR
//     //
//     const getWaypoints = () => {
//       const W = canvas.width, H = canvas.height, M = MARGIN;
//       return [
//         { x: M,       y: M       },  // TL
//         { x: W / 2,   y: M       },  // TM
//         { x: W - M,   y: M       },  // TR
//         { x: W - M,   y: H / 2   },  // RM
//         { x: W - M,   y: H - M   },  // BR
//         { x: W / 2,   y: H - M   },  // BM
//         { x: M,       y: H - M   },  // BL
//         { x: M,       y: H / 2   },  // LM
//       ];
//     };

//     let waypoints  = getWaypoints();
//     let wpIndex    = 0;               // current target waypoint
//     let driftX     = waypoints[0].x;
//     let driftY     = waypoints[0].y;
//     const TRAVEL_SPEED = 0.6;        // px per frame toward next waypoint

//     // Morph: 0=sphere fully, 1=cube fully
//     let morphT     = 0;
//     let morphDir   = 1;             // 1 = sphere→cube, -1 = cube→sphere
//     const MORPH_SPEED = 0.0018;     // how fast morphing happens
//     const HOLD_FRAMES = 180;        // frames to hold at each extreme
//     let holdCounter = 0;
//     let holding = false;

//     const draw = () => {
//       ctx.clearRect(0, 0, canvas.width, canvas.height);

//       // ── Update drift — follow perimeter waypoints ───────────────────
//       waypoints = getWaypoints();   // recalc on resize
//       const target = waypoints[wpIndex];
//       const dx = target.x - driftX;
//       const dy = target.y - driftY;
//       const dist = Math.sqrt(dx * dx + dy * dy);

//       if (dist < TRAVEL_SPEED + 1) {
//         // Reached this waypoint — move to next one
//         driftX = target.x;
//         driftY = target.y;
//         wpIndex = (wpIndex + 1) % waypoints.length;
//       } else {
//         // Step toward current waypoint
//         driftX += (dx / dist) * TRAVEL_SPEED;
//         driftY += (dy / dist) * TRAVEL_SPEED;
//       }

//       const centerX = driftX;
//       const centerY = driftY;

//       // ── Update morph ─────────────────────────────────────────────
//       if (holding) {
//         holdCounter++;
//         if (holdCounter >= HOLD_FRAMES) {
//           holding = false;
//           holdCounter = 0;
//           morphDir *= -1;
//         }
//       } else {
//         morphT += MORPH_SPEED * morphDir;
//         if (morphT >= 1) { morphT = 1; holding = true; }
//         if (morphT <= 0) { morphT = 0; holding = true; }
//       }

//       const eased = easeInOut(morphT);
//       const pts3D = lerpPoints(spherePts, cubePts, eased);

//       // ── Rotate all points ─────────────────────────────────────────
//       rotX += ROT_SPEED_X;
//       rotY += ROT_SPEED_Y;

//       const cosX = Math.cos(rotX), sinX = Math.sin(rotX);
//       const cosY = Math.cos(rotY), sinY = Math.sin(rotY);

//       const rotated = pts3D.map(({ x, y, z }) => {
//         // Rotate around Y axis
//         const x1 = x * cosY - z * sinY;
//         const z1 = x * sinY + z * cosY;
//         // Rotate around X axis
//         const y2 = y * cosX - z1 * sinX;
//         const z2 = y * sinX + z1 * cosX;
//         return { x: x1, y: y2, z: z2 };
//       });

//       const FOV = 350;

//       // Project to 2D
//       const projected = rotated.map(({ x, y, z }) =>
//         project(x, y, z, centerX, centerY, FOV)
//       );

//       // ── Draw connecting lines between nearby points ───────────────
//       for (let i = 0; i < projected.length; i++) {
//         for (let j = i + 1; j < projected.length; j++) {
//           const pi = projected[i];
//           const pj = projected[j];
//           const dx = pi.sx - pj.sx;
//           const dy = pi.sy - pj.sy;
//           const dist = Math.sqrt(dx * dx + dy * dy);

//           if (dist < CONNECTION_DIST) {
//             const alpha = (1 - dist / CONNECTION_DIST) * 0.35;
//             // Colour shifts yellow→green as morphT goes 0→1
//             const r = Math.round(248 - eased * 236);   // 248→12
//             const g = Math.round(201 + eased * (131 - 201) * -1); // stay greenish
//             const gv = Math.round(100 + eased * 131);
//             ctx.beginPath();
//             ctx.moveTo(pi.sx, pi.sy);
//             ctx.lineTo(pj.sx, pj.sy);
//             ctx.strokeStyle = `rgba(${r},${gv},2,${alpha})`;
//             ctx.lineWidth = 0.6;
//             ctx.stroke();
//           }
//         }
//       }

//       // ── Draw dots ─────────────────────────────────────────────────
//       projected.forEach(({ sx, sy, scale }) => {
//         const dotR  = Math.max(0.8, 2.2 * scale);
//         const glowR = dotR * 5;

//         // Glow halo
//         const glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, glowR);
//         // Colour shifts from yellow (sphere) to green (cube)
//         const yr = Math.round(248 * (1 - eased) + 12  * eased);
//         const yg = Math.round(201 * (1 - eased) + 131 * eased);
//         glow.addColorStop(0,   `rgba(${yr},${yg},2,${0.6 * scale})`);
//         glow.addColorStop(0.4, `rgba(${yr},${yg},2,${0.15 * scale})`);
//         glow.addColorStop(1,   "rgba(0,0,0,0)");

//         ctx.beginPath();
//         ctx.arc(sx, sy, glowR, 0, Math.PI * 2);
//         ctx.fillStyle = glow;
//         ctx.fill();

//         // Core dot
//         ctx.beginPath();
//         ctx.arc(sx, sy, dotR, 0, Math.PI * 2);
//         ctx.fillStyle = `rgba(${yr},${yg},2,${0.9 * scale})`;
//         ctx.fill();
//       });

//       animId = requestAnimationFrame(draw);
//     };

//     animId = requestAnimationFrame(draw);
//     return () => {
//       cancelAnimationFrame(animId);
//       window.removeEventListener("resize", resize);
//     };
//   }, []);

//   return (
//     <canvas
//       ref={canvasRef}
//       style={{
//         position: "fixed",
//         top: 0, left: 0,
//         width: "100%", height: "100%",
//         pointerEvents: "none",
//         zIndex: 0,
//       }}
//     />
//   );
// }

// export default ParticleBackground;


// ---------------------------------------------------------

import { useEffect, useRef } from "react";

// ─────────────────────────────────────────────────────────────────────
//  ANTIGRAVITY-STYLE ANIMATION
//  Exactly replicates the Google Antigravity site effect:
//  • Glowing coloured ring-dots float freely across the whole page
//  • Each particle has soft spring physics — slight wander/drift
//  • Particles near each other draw faint connecting lines
//  • Each dot is a glowing ring (hollow circle) with a colour halo
//  • Mouse repels particles gently when cursor moves nearby
//  • Particles never stay in the centre — they roam the full viewport
// ─────────────────────────────────────────────────────────────────────

// Antigravity colour palette — vivid spectrum exactly like the site
const PALETTE = [
  { r: 255, g:  80, b: 120 },  // rose-pink
  { r: 255, g: 160, b:  40 },  // amber-orange
  { r: 255, g: 220, b:  30 },  // bright yellow
  { r:  80, g: 220, b: 100 },  // mint-green
  { r:  60, g: 200, b: 255 },  // sky-blue
  { r: 140, g:  80, b: 255 },  // violet
  { r: 255, g:  80, b: 200 },  // hot-pink
  { r:  40, g: 255, b: 200 },  // teal
];

const COUNT        = 55;    // number of particles
const RING_RADIUS  = 6;     // size of each ring dot (px)
const LINK_DIST    = 140;   // px — max dist to draw connecting line
const SPEED        = 0.55;  // base movement speed
const WANDER       = 0.012; // how much random steering per frame
const MOUSE_RADIUS = 130;   // px — mouse repulsion radius
const MOUSE_FORCE  = 2.2;   // strength of mouse push

// ── Perlin-like smooth random using sin hash ─────────────────────────
function smoothRand(seed) {
  return (Math.sin(seed * 127.1 + 311.7) * 43758.5453) % 1;
}

function makeParticle(i, w, h) {
  const col = PALETTE[i % PALETTE.length];
  // Spread across full screen, bias toward edges
  const side = Math.floor(Math.random() * 4);
  let x, y;
  switch (side) {
    case 0: x = Math.random() * w;       y = Math.random() * h * 0.3;        break; // top
    case 1: x = Math.random() * w;       y = h * 0.7 + Math.random() * h * 0.3; break; // bottom
    case 2: x = Math.random() * w * 0.3; y = Math.random() * h;              break; // left
    default:x = w * 0.7 + Math.random() * w * 0.3; y = Math.random() * h;   break; // right
  }
  const angle = Math.random() * Math.PI * 2;
  return {
    x, y,
    vx: Math.cos(angle) * SPEED,
    vy: Math.sin(angle) * SPEED,
    col,
    // each particle gets a unique wander phase so they don't sync
    wanderAngle: Math.random() * Math.PI * 2,
    wanderSpeed: 0.008 + Math.random() * 0.015,
    // pulsing ring size
    pulsePhase: Math.random() * Math.PI * 2,
    pulseSpeed: 0.03 + Math.random() * 0.02,
    size: RING_RADIUS * (0.7 + Math.random() * 0.8),
    // trail history
    trail: [],
  };
}

function ParticleBackground() {
  const canvasRef = useRef(null);
  const mouseRef  = useRef({ x: -999, y: -999 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx    = canvas.getContext("2d");
    let animId;

    // ── Resize ──────────────────────────────────────────────────────
    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = document.body.scrollHeight; // full page height
    };
    resize();
    window.addEventListener("resize", resize);

    // ── Mouse tracking ───────────────────────────────────────────────
    const onMouse = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY + window.scrollY };
    };
    window.addEventListener("mousemove", onMouse);

    // ── Init particles ───────────────────────────────────────────────
    let particles = Array.from({ length: COUNT }, (_, i) =>
      makeParticle(i, canvas.width, canvas.height)
    );

    // ── Draw loop ────────────────────────────────────────────────────
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const W = canvas.width;
      const H = canvas.height;
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      // ── Update each particle ───────────────────────────────────────
      particles.forEach((p) => {
        // 1. Wander steering — smooth random direction change
        p.wanderAngle += (Math.random() - 0.5) * p.wanderSpeed * 2;
        p.vx += Math.cos(p.wanderAngle) * WANDER;
        p.vy += Math.sin(p.wanderAngle) * WANDER;

        // 2. Clamp speed
        const spd = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        if (spd > SPEED * 1.8) { p.vx *= 0.97; p.vy *= 0.97; }
        if (spd < SPEED * 0.3) { p.vx *= 1.03; p.vy *= 1.03; }

        // 3. Mouse repulsion
        const mdx = p.x - mx;
        const mdy = p.y - my;
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mdist < MOUSE_RADIUS && mdist > 0) {
          const force = (1 - mdist / MOUSE_RADIUS) * MOUSE_FORCE;
          p.vx += (mdx / mdist) * force;
          p.vy += (mdy / mdist) * force;
        }

        // 4. Soft boundary push — pushes back from edges gently
        const EDGE = 80;
        if (p.x < EDGE)     p.vx += (EDGE - p.x) * 0.003;
        if (p.x > W - EDGE) p.vx -= (p.x - (W - EDGE)) * 0.003;
        if (p.y < EDGE)     p.vy += (EDGE - p.y) * 0.003;
        if (p.y > H - EDGE) p.vy -= (p.y - (H - EDGE)) * 0.003;

        // 5. Move
        p.x += p.vx;
        p.y += p.vy;

        // 6. Store trail (last 12 positions)
        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 12) p.trail.shift();

        // 7. Pulse phase
        p.pulsePhase += p.pulseSpeed;
      });

      // ── Draw trails ────────────────────────────────────────────────
      particles.forEach((p) => {
        const { r, g, b } = p.col;
        for (let t = 1; t < p.trail.length; t++) {
          const alpha = (t / p.trail.length) * 0.18;
          ctx.beginPath();
          ctx.moveTo(p.trail[t - 1].x, p.trail[t - 1].y);
          ctx.lineTo(p.trail[t].x, p.trail[t].y);
          ctx.strokeStyle = `rgba(${r},${g},${b},${alpha})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      });

      // ── Draw connecting lines ──────────────────────────────────────
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < LINK_DIST) {
            const alpha = (1 - dist / LINK_DIST) * 0.22;
            // blend the two particle colours for the line
            const r = Math.round((a.col.r + b.col.r) / 2);
            const g = Math.round((a.col.g + b.col.g) / 2);
            const bv= Math.round((a.col.b + b.col.b) / 2);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${r},${g},${bv},${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      // ── Draw each particle (glowing ring) ─────────────────────────
      particles.forEach((p) => {
        const { r, g, b } = p.col;
        const pulse = 0.7 + 0.3 * Math.sin(p.pulsePhase);
        const sz    = p.size * pulse;

        // Outer soft glow (large radial gradient)
        const glowSize = sz * 5;
        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowSize);
        glow.addColorStop(0,   `rgba(${r},${g},${b},${0.35 * pulse})`);
        glow.addColorStop(0.3, `rgba(${r},${g},${b},${0.12 * pulse})`);
        glow.addColorStop(1,   `rgba(${r},${g},${b},0)`);
        ctx.beginPath();
        ctx.arc(p.x, p.y, glowSize, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();

        // Inner glow ring
        ctx.beginPath();
        ctx.arc(p.x, p.y, sz * 1.6, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${r},${g},${b},${0.2 * pulse})`;
        ctx.lineWidth = sz * 0.8;
        ctx.stroke();

        // The main hollow RING — Antigravity's signature dot style
        ctx.beginPath();
        ctx.arc(p.x, p.y, sz, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${r},${g},${b},${0.9 * pulse})`;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Bright centre fill dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, sz * 0.3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${0.7 * pulse})`;
        ctx.fill();
      });

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position : "fixed",
        top      : 0,
        left     : 0,
        width    : "100%",
        height   : "100%",
        pointerEvents: "none",
        zIndex   : 0,
      }}
    />
  );
}

export default ParticleBackground;