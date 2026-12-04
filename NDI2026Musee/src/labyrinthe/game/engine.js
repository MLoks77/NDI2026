import { W, H, TILE, D4, GAME_TIME, SHUFFLE_MS, MOVE_MS, BULLET_MS, BOT_TYPES, DIFFICULTIES } from './constants.js'
import { generateMaze, randomFloor } from './maze.js'
import { EFFECTS, EFFECT_KEYS, SEQUENCES } from './effects.js'

const R = (n) => Math.floor(Math.random() * n)
let toastId = 0
const say = (s, text) => { s.toast = { id: ++toastId, text } }
const sound = (s, hz, len = 0.1) => s.sounds.push([hz, len])
const loseLife = (s, text) => {
  s.lives -= 1
  say(s, s.lives > 0 ? `${text} : ${s.lives} vie${s.lives > 1 ? 's' : ''}` : 'Game Over')
  if (s.lives <= 0) {
    s.lives = 0
    s.status = 'lost'
    s.reason = 'lives'
  }
}

/* État de partie : objet mutable, hors React. Le HUD en reçoit un instantané. */
export function createGame(difficulty) {
  const { grid, doors } = generateMaze(EFFECT_KEYS)
  const s = {
    grid, doors, status: 'run', reason: null, clock: 0, timeLeft: GAME_TIME, score: 0, lives: 5,
    p: { x: 1, y: 1, d: [1, 0] }, bots: [], bullets: [],
    fx: { invc: 0, invp: 0, drunk: 0, x2: 0 }, hist: [],
    shuffleAt: SHUFFLE_MS, lastMove: 0, lastShot: 0, acc: 0, toast: null, sounds: [],
  }
  s.bots = DIFFICULTIES[difficulty].bots.map((type) => ({ type, ...randomFloor(grid, 10), moveAt: 0, shootAt: 0, hitAt: 0 }))
  return s
}

export function snapshot(s) {
  const fx = {}
  for (const k in s.fx) { const left = Math.ceil((s.fx[k] - s.clock) / 1000); if (left > 0) fx[k] = left }
  return { score: s.score, timeLeft: s.timeLeft, lives: s.lives, fx, toast: s.toast }
}

export function update(s, dt, dir) {
  if (s.status !== 'run') return
  s.clock += dt
  s.timeLeft -= dt / 1000
  if (s.timeLeft <= 0) { s.timeLeft = 0; s.status = 'lost'; s.reason = 'time'; return }

  if (s.clock >= s.shuffleAt) {
    s.shuffleAt = s.clock + SHUFFLE_MS
    for (const k in s.doors) s.doors[k].effect = EFFECT_KEYS[R(EFFECT_KEYS.length)]
    say(s, 'Les portes ont changé')
  }
  if (dir && s.clock - s.lastMove > MOVE_MS) {
    s.lastMove = s.clock
    let d = dir
    if (s.clock < s.fx.drunk) d = D4[R(4)]
    else if (s.clock < s.fx.invc) d = [-d[0], -d[1]]
    tryMove(s, d)
  }
  s.acc += dt
  while (s.acc >= BULLET_MS && s.status === 'run') { s.acc -= BULLET_MS; stepBullets(s) }
  for (const b of s.bots) botTurn(s, b)
}

function tryMove(s, [dx, dy]) {
  s.p.d = [dx, dy]
  const nx = s.p.x + dx, ny = s.p.y + dy, v = s.grid[ny][nx]
  if (v === TILE.WALL || v === TILE.DWALL) return sound(s, 90, 0.05)
  s.p.x = nx; s.p.y = ny
  if (v === TILE.DOOR) openDoor(s, nx, ny)
  if (v === TILE.EXIT) { s.score += Math.round(s.timeLeft) * 10; s.status = 'won' }
}

function openDoor(s, x, y) {
  const door = s.doors[`${x},${y}`]
  s.grid[y][x] = TILE.FLOOR
  const fx = EFFECTS[door.effect]
  fx.apply(s); sound(s, fx.hz); say(s, fx.label)
  s.hist = [...s.hist, door.effect].slice(-3)
  const combo = SEQUENCES.find((q) => q.seq.every((k, i) => s.hist[s.hist.length - q.seq.length + i] === k))
  if (combo) { combo.apply(s); say(s, combo.label); s.hist = [] }
}

export function shoot(s) {
  if (s.status !== 'run' || s.clock - s.lastShot < 250) return
  s.lastShot = s.clock
  s.bullets.push({ x: s.p.x, y: s.p.y, dx: s.p.d[0], dy: s.p.d[1], from: 'player' })
  sound(s, 500, 0.04)
}

function stepBullets(s) {
  s.bullets = s.bullets.filter((b) => {
    b.x += b.dx; b.y += b.dy
    const v = s.grid[b.y][b.x]
    if (v === TILE.WALL) { if (b.from === 'player') { s.timeLeft -= 2; say(s, 'Mur indestructible : −2 s') } return false }
    if (v === TILE.DWALL) { s.grid[b.y][b.x] = TILE.FLOOR; if (b.from === 'player') say(s, 'Raccourci ouvert'); return false }
    if (b.from === 'bot' && b.x === s.p.x && b.y === s.p.y) { s.score -= 50; loseLife(s, 'Touché : −50'); sound(s, 120, 0.15); return false }
    if (b.from === 'player') {
      const bot = s.bots.find((q) => q.x === b.x && q.y === b.y)
      if (bot) {
        const pts = BOT_TYPES[bot.type].points
        s.score += pts; say(s, `Adversaire touché : +${pts}`)
        Object.assign(bot, randomFloor(s.grid, 10))
        return false
      }
    }
    return true
  })
}

/* Un pas vers le joueur par le plus court chemin (BFS) */
function chase(s, b) {
  const k = (x, y) => y * W + x, start = k(b.x, b.y), prev = { [start]: -1 }, queue = [[b.x, b.y]]
  while (queue.length) {
    const [x, y] = queue.shift()
    if (x === s.p.x && y === s.p.y) break
    for (const [dx, dy] of D4) {
      const X = x + dx, Y = y + dy
      if (s.grid[Y][X] === TILE.FLOOR && !(k(X, Y) in prev)) { prev[k(X, Y)] = k(x, y); queue.push([X, Y]) }
    }
  }
  let c = k(s.p.x, s.p.y)
  if (!(c in prev)) return false
  if (c === start) return true
  while (prev[c] !== start) c = prev[c]
  b.x = c % W; b.y = Math.floor(c / W)
  return true
}

function botTurn(s, b) {
  const t = BOT_TYPES[b.type]
  if (s.clock > b.moveAt) {
    b.moveAt = s.clock + t.speed
    if (!(t.chases && chase(s, b))) {
      const [dx, dy] = D4[R(4)]
      if (s.grid[b.y + dy][b.x + dx] === TILE.FLOOR) { b.x += dx; b.y += dy }
    }
  }
  const same = b.x === s.p.x && b.y === s.p.y
  if (same && s.clock > b.hitAt) { b.hitAt = s.clock + 1000; s.score -= 30; loseLife(s, 'Contact : −30'); sound(s, 110, 0.12) }
  if (t.shoots && !same && s.clock > b.shootAt && (b.x === s.p.x || b.y === s.p.y)) {
    const dx = Math.sign(s.p.x - b.x), dy = Math.sign(s.p.y - b.y)
    let x = b.x, y = b.y, clear = true
    while (x !== s.p.x || y !== s.p.y) {
      x += dx; y += dy
      if (s.grid[y][x] === TILE.WALL || s.grid[y][x] === TILE.DWALL) { clear = false; break }
    }
    if (clear) { b.shootAt = s.clock + 1800; s.bullets.push({ x: b.x, y: b.y, dx, dy, from: 'bot' }) }
  }
}
