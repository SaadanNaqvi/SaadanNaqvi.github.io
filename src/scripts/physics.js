// Plain O(n²) gravity around a heavy centre, stepped with Velocity Verlet.
const CENTRE = 1500
// Stronger than this and close passes scatter the disc within a minute.
const MUTUAL = 0.1
const PULL = 900
const ESCAPE = 800

function placeBody(b) {
  const r = 70 + 430 * Math.sqrt(Math.random())
  const a = Math.random() * 2 * Math.PI
  const v = Math.sqrt(CENTRE / r)
  return Object.assign(b, {
    x: r * Math.cos(a), y: r * Math.sin(a), z: (Math.random() - 0.5) * 30,
    vx: -v * Math.sin(a), vy: v * Math.cos(a), vz: 0,
    ax: 0, ay: 0, az: 0,
    mass: Math.random() ** 6 * 6 + 0.2,
  })
}

export const createBodies = (n) => Array.from({ length: n }, () => placeBody({}))

export function applyForces(bodies, pointer) {
  for (const b of bodies) {
    const k = -CENTRE / (b.x * b.x + b.y * b.y + b.z * b.z + 400) ** 1.5
    b.ax = b.x * k
    b.ay = b.y * k
    b.az = b.z * k
    if (pointer) {
      const dx = pointer.x - b.x
      const dy = pointer.y - b.y
      const f = PULL / (dx * dx + dy * dy + 2500) ** 1.5
      b.ax += dx * f
      b.ay += dy * f
    }
  }
  for (let i = 0; i < bodies.length; i++) {
    const a = bodies[i]
    for (let j = i + 1; j < bodies.length; j++) {
      const b = bodies[j]
      const dx = b.x - a.x
      const dy = b.y - a.y
      const dz = b.z - a.z
      const d2 = dx * dx + dy * dy + dz * dz + 60
      const f = MUTUAL / (d2 * Math.sqrt(d2))
      a.ax += dx * f * b.mass
      a.ay += dy * f * b.mass
      a.az += dz * f * b.mass
      b.ax -= dx * f * a.mass
      b.ay -= dy * f * a.mass
      b.az -= dz * f * a.mass
    }
  }
}

function kick(bodies, h) {
  for (const b of bodies) {
    b.vx += (b.ax * h) / 2
    b.vy += (b.ay * h) / 2
    b.vz += (b.az * h) / 2
  }
}

export function step(bodies, h, pointer) {
  kick(bodies, h)
  for (const b of bodies) {
    b.x += b.vx * h
    b.y += b.vy * h
    b.z += b.vz * h
    if (Math.hypot(b.x, b.y, b.z) > ESCAPE) placeBody(b)
  }
  applyForces(bodies, pointer)
  kick(bodies, h)
}
