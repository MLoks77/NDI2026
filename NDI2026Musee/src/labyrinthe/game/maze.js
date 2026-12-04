import { W, H, TILE } from './constants.js'

const R = (n) => Math.floor(Math.random() * n)

/* Labyrinthe parfait (backtracker) + murs destructibles + portes */
export function generateMaze(effectKeys, doorCount = 14) {
  const grid = Array.from({ length: H }, () => Array(W).fill(TILE.WALL))
  const stack = [[1, 1]]
  grid[1][1] = TILE.FLOOR
  while (stack.length) {
    const [x, y] = stack[stack.length - 1]
    const next = [[2, 0], [-2, 0], [0, 2], [0, -2]].filter(([a, b]) => {
      const X = x + a, Y = y + b
      return X > 0 && Y > 0 && X < W - 1 && Y < H - 1 && grid[Y][X] === TILE.WALL
    })
    if (!next.length) { stack.pop(); continue }
    const [a, b] = next[R(next.length)]
    grid[y + b / 2][x + a / 2] = TILE.FLOOR
    grid[y + b][x + a] = TILE.FLOOR
    stack.push([x + a, y + b])
  }
  for (let i = 0; i < 70; i++) {
    const x = 1 + R(W - 2), y = 1 + R(H - 2)
    if (grid[y][x] === TILE.WALL) grid[y][x] = TILE.DWALL
  }
  grid[H - 2][W - 2] = TILE.EXIT

  const doors = {}
  for (let i = 0; i < doorCount; i++) {
    const x = 1 + R(W - 2), y = 1 + R(H - 2)
    if (grid[y][x] === TILE.FLOOR && x + y > 4) {
      grid[y][x] = TILE.DOOR
      doors[`${x},${y}`] = { hue: R(360), effect: effectKeys[R(effectKeys.length)] }
    }
  }
  return { grid, doors }
}

/* Case libre au hasard, à au moins minDist du départ */
export function randomFloor(grid, minDist = 0) {
  let x, y
  do { x = 1 + R(W - 2); y = 1 + R(H - 2) } while (grid[y][x] !== TILE.FLOOR || Math.abs(x - 1) + Math.abs(y - 1) < minDist)
  return { x, y }
}
