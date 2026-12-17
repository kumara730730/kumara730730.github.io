import { writeFileSync } from 'node:fs'
import sharp from 'sharp'
// Original short ambient loops. Each voice is synthesized at export, with no samples.
const rate = 22050
function record(name: string, bpm: number, chords: number[][]) {
  const step = 60 / bpm / 2
  const samples = Math.ceil(rate * step * 64)
  const out = Buffer.alloc(44 + samples * 2)
  out.write('RIFF')
  out.writeUInt32LE(out.length - 8, 4)
  out.write('WAVEfmt ', 8)
  out.writeUInt32LE(16, 16)
  out.writeUInt16LE(1, 20)
  out.writeUInt16LE(1, 22)
  out.writeUInt32LE(rate, 24)
  out.writeUInt32LE(rate * 2, 28)
  out.writeUInt16LE(2, 32)
  out.writeUInt16LE(16, 34)
  out.write('data', 36)
  out.writeUInt32LE(samples * 2, 40)
  const mix = new Float32Array(samples)
  const tone = (at: number, key: number, gain: number, length: number, rise: number) => {
    const pitch = 440 * 2 ** ((key - 69) / 12)
    for (let j = 0; j < length * rate; j++) {
      const t = j / rate,
        p = t * 6.283185 * pitch
      const v = Math.sin(p + 0.29 * Math.sin(2 * p)) + 0.19 * Math.sin(p * 2.006) + 0.12 * Math.sin(0.5 * p)
      mix[(Math.round(at * rate) + j) % samples] +=
        gain * v * Math.min(1, t / rise) * Math.exp((-4 * t) / length) * (1 - t / length)
    }
  }
  for (let n = 0; n < 64; n++) {
    const chord = chords[Math.floor(n / 8) % 4]
    if (n % 8 === 0) {
      chord.forEach((note, j) => tone(n * step + j * 0.03, note, 0.117, step * 14, 0.32))
      tone(n * step, chord[0] - 12, 0.26, step * 11, 0.028)
    }
    if (n % 3 !== 1)
      tone(
        n * step,
        chord[[0, 2, 3, 2, 1, 2, 3, 1][n % 8]] + (n % 7 === 0 ? 24 : 12),
        0.13,
        step * 5,
        0.009,
      )
    if (n % 4 === 0) tone(n * step, 34, 0.32, 0.36, 0.007)
  }
  mix.forEach((v, i) => out.writeInt16LE(Math.round(Math.tanh(v * 1.45) * 30000), 44 + i * 2))
  writeFileSync('public/audio/' + name + '.wav', out)
}
record('afterglow', 72, [
  [45, 52, 55, 60],
  [41, 48, 52, 57],
  [48, 55, 59, 64],
  [43, 50, 57, 62],
])
record('night-train', 94, [
  [38, 45, 53, 60],
  [46, 53, 57, 62],
  [41, 48, 55, 60],
  [43, 50, 53, 58],
])
await sharp(Buffer.from(Array.from({ length: 128 * 128 }, () => Math.random() * 255)), {
  raw: { width: 128, height: 128, channels: 1 },
})
  .toColourspace('b-w')
  .png({ palette: true, colours: 16 })
  .toFile('public/grain.png')
