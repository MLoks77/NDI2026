export const W = 21
export const H = 15
export const T = 32
export const GAME_TIME = 90        // secondes
export const SHUFFLE_MS = 15000    // les portes changent d'effet
export const MOVE_MS = 120
export const BULLET_MS = 45

export const TILE = { FLOOR: 0, WALL: 1, DWALL: 2, DOOR: 3, EXIT: 4 }
export const D4 = [[0, -1], [0, 1], [-1, 0], [1, 0]]

export const KEYMAP = {
  ArrowUp: [0, -1], z: [0, -1], w: [0, -1],
  ArrowDown: [0, 1], s: [0, 1],
  ArrowLeft: [-1, 0], q: [-1, 0], a: [-1, 0],
  ArrowRight: [1, 0], d: [1, 0],
}

/* Types d'adversaires : ajoute le tien ici puis dans DIFFICULTIES */
export const BOT_TYPES = {
  tireur:   { label: 'Tireur',   color: '#f43f5e', speed: 400, shoots: true, points: 50,  hint: 'Te vise en ligne droite' },
  chasseur: { label: 'Chasseur', color: '#f59e0b', speed: 520, chases: true, points: 100, hint: 'Te poursuit par le plus court chemin' },
  rapide:   { label: 'Rapide',   color: '#a855f7', speed: 220, points: 75,  hint: 'Le contact coûte 30 points' },
}

export const DIFFICULTIES = {
  facile:    { label: 'Facile',    bots: ['tireur', 'rapide'], desc: '2 adversaires' },
  normal:    { label: 'Normal',    bots: ['tireur', 'tireur', 'chasseur', 'rapide'], desc: '4 adversaires dont un chasseur' },
  difficile: { label: 'Difficile', bots: ['tireur', 'tireur', 'tireur', 'chasseur', 'chasseur', 'rapide'], desc: '6 adversaires dont 2 chasseurs' },
}

export const SWATCHES = ['#fbbf24', '#f43f5e', '#34d399', '#38bdf8', '#a855f7', '#fb923c']

/* Palette du canvas : à adapter aux couleurs du défi national */
export const PALETTE = {
  floor: '#0b1220', wall: '#334155', dwall: '#364559', exit: '#34d399',
  doorText: 'rgba(11,18,32,.85)', botBullet: '#f43f5e',
}
