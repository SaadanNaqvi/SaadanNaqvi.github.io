import { applyForces, createBodies, step } from './physics.js'

const BACKGROUND = '10, 10, 11'
const TILT = 0.42
const STEP = 0.8 // simulation time per 60 Hz frame

export function startOrbit(canvas, button) {
  const ctx = canvas.getContext('2d')
  const bodies = createBodies(innerWidth < 700 ? 200 : 360)
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let width, height, scale, frame, last
  let pointer = null
  let visible = true
  let playing = !reduced.matches

  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2)
    width = canvas.clientWidth
    height = canvas.clientHeight
    scale = Math.max(width, 700) / 900
    canvas.width = width * dpr
    canvas.height = height * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    draw(1)
  }

  const dot = (x, y, r, colour) => {
    ctx.fillStyle = colour
    ctx.beginPath()
    ctx.arc(x, y, r, 0, 2 * Math.PI)
    ctx.fill()
  }

  // Painting the background at low opacity leaves the trails behind.
  const draw = (fade) => {
    const cx = width * 0.6
    const cy = height * 0.42
    ctx.fillStyle = `rgba(${BACKGROUND}, ${fade})`
    ctx.fillRect(0, 0, width, height)
    for (const b of bodies) {
      const speed = Math.hypot(b.vx, b.vy)
      const colour = speed > 3 ? '#cfe0ff' : speed > 2.1 ? '#fff3e2' : '#ffb374'
      dot(cx + b.x * scale, cy + (b.y * TILT - b.z) * scale, 0.8 + Math.cbrt(b.mass) * 1.1, colour)
    }
    dot(cx, cy, 5, '#fff')
  }

  const loop = (now) => {
    const frames = Math.min((now - (last ?? now)) / (1000 / 60), 2)
    last = now
    step(bodies, STEP * frames, pointer)
    draw(1 - 0.93 ** frames)
    frame = requestAnimationFrame(loop)
  }

  const update = () => {
    cancelAnimationFrame(frame)
    last = undefined
    button.textContent = playing ? 'Pause' : 'Play simulation'
    if (visible && playing) frame = requestAnimationFrame(loop)
  }

  resize()
  applyForces(bodies)
  for (let i = 0; i < 60; i++) {
    step(bodies, STEP)
    draw(0.05)
  }

  const hero = canvas.parentElement
  hero.addEventListener('pointermove', (e) => {
    const box = canvas.getBoundingClientRect()
    pointer = {
      x: (e.clientX - box.left - width * 0.6) / scale,
      y: (e.clientY - box.top - height * 0.42) / scale / TILT,
    }
  })
  for (const type of ['pointerleave', 'pointercancel']) hero.addEventListener(type, () => { pointer = null })
  new ResizeObserver(() => {
    if (canvas.clientWidth !== width || canvas.clientHeight !== height) resize()
  }).observe(canvas)
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    update()
  }).observe(canvas)
  reduced.addEventListener('change', () => {
    playing = !reduced.matches
    update()
  })
  button.addEventListener('click', () => {
    playing = !playing
    update()
  })
  button.hidden = false
}
