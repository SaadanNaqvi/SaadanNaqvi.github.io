import assert from 'node:assert/strict'
import { test } from 'node:test'
import { applyForces, createBodies, step } from './physics.js'

const radius = (b) => Math.hypot(b.x, b.y, b.z)
const mean = (xs) => xs.reduce((a, b) => a + b) / xs.length

test('orbits stay put over a minute of frames', () => {
  const bodies = createBodies(120)
  applyForces(bodies)
  const before = mean(bodies.map(radius))
  for (let i = 0; i < 3600; i++) step(bodies, 0.8)
  const after = mean(bodies.map(radius))
  assert.ok(Math.abs(after / before - 1) < 0.25, `mean radius went from ${before} to ${after}`)
})

test('the pointer pulls bodies towards it', () => {
  const [body] = createBodies(1)
  Object.assign(body, { x: 300, y: 0, z: 0 })
  applyForces([body])
  const alone = body.ax
  applyForces([body], { x: 400, y: 0 })
  assert.ok(body.ax > alone)
})

test('escaped bodies come back', () => {
  const bodies = createBodies(1)
  bodies[0].x = 99999
  step(bodies, 0.8)
  assert.ok(radius(bodies[0]) <= 501)
})
