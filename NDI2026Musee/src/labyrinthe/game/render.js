import { W, H, T, TILE, BOT_TYPES, PALETTE } from './constants.js'

function rect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h)
  ctx.fill()
}

export function draw(ctx, s, playerColor) {
  ctx.shadowBlur = 0
  ctx.fillStyle = PALETTE.floor
  ctx.fillRect(0, 0, W * T, H * T)

  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const v = s.grid[y][x]
    if (v === TILE.WALL || v === TILE.DWALL || v === TILE.EXIT) {
      ctx.fillStyle = v === TILE.WALL ? PALETTE.wall : v === TILE.DWALL ? PALETTE.dwall : PALETTE.exit
      rect(ctx, x * T + 1, y * T + 1, T - 2, T - 2, 6)
      if (v === TILE.DWALL) {
        ctx.strokeStyle = 'rgba(241,245,249,.78)'
        ctx.lineWidth = 2
        ctx.setLineDash([4, 4])
        ctx.beginPath()
        ctx.moveTo(x * T + 7, y * T + 20)
        ctx.lineTo(x * T + 14, y * T + 13)
        ctx.lineTo(x * T + 21, y * T + 20)
        ctx.stroke()
        ctx.setLineDash([])
      }
    } else if (v === TILE.DOOR) {
      ctx.fillStyle = `hsl(${s.doors[`${x},${y}`].hue} 70% 58%)`
      rect(ctx, x * T + 4, y * T + 4, T - 8, T - 8, 8)
      ctx.fillStyle = PALETTE.doorText
      ctx.font = '600 16px Inter, system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('?', x * T + T / 2, y * T + T / 2 + 6)
    }
  }
  for (const b of s.bots) {
    const c = BOT_TYPES[b.type].color
    ctx.fillStyle = c; ctx.shadowColor = c; ctx.shadowBlur = 10
    rect(ctx, b.x * T + 6, b.y * T + 6, T - 12, T - 12, 5)
  }
  for (const b of s.bullets) {
    const c = b.from === 'player' ? playerColor : PALETTE.botBullet
    ctx.fillStyle = c; ctx.shadowColor = c; ctx.shadowBlur = 12
    ctx.beginPath(); ctx.arc(b.x * T + T / 2, b.y * T + T / 2, 5, 0, 7); ctx.fill()
  }
  const { x, y, d } = s.p
  ctx.fillStyle = playerColor; ctx.shadowColor = playerColor; ctx.shadowBlur = 16
  ctx.beginPath(); ctx.arc(x * T + T / 2, y * T + T / 2, T / 2 - 5, 0, 7); ctx.fill()
  ctx.shadowBlur = 0; ctx.fillStyle = 'rgba(11,18,32,.85)'
  ctx.beginPath(); ctx.arc(x * T + T / 2 + d[0] * 7, y * T + T / 2 + d[1] * 7, 4, 0, 7); ctx.fill()
}
