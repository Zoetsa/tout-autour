/** Browser French text-to-speech (prefers a Québec voice when the device has one). */
export const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window

export function speak(text: string): boolean {
  if (!canSpeak()) return false
  try {
    const synth = window.speechSynthesis
    synth.cancel()
    const u = new SpeechSynthesisUtterance(text)
    const voices = synth.getVoices()
    const v = voices.find((x) => x.lang === 'fr-CA') ?? voices.find((x) => x.lang.startsWith('fr'))
    if (v) u.voice = v
    u.lang = v?.lang ?? 'fr-CA'
    u.rate = 0.92
    synth.speak(u)
    return true
  } catch {
    return false
  }
}
