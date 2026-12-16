/**
 * Synthèse vocale (Web Speech API, voix fr-FR)
 */

let cachedVoice: SpeechSynthesisVoice | null = null;
let lastSpokenText = '';
let lastSpokenRate = 0.92;

export function getFrenchVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return null;
  }
  if (cachedVoice) {
    return cachedVoice;
  }
  try {
    const voices = window.speechSynthesis.getVoices();
    const frExact = voices.find((v) => v.lang.toLowerCase() === 'fr-fr');
    const frAny = voices.find((v) => v.lang.toLowerCase().startsWith('fr'));
    cachedVoice = frExact || frAny || null;
    return cachedVoice;
  } catch {
    return null;
  }
}

export function hasFrenchVoice(): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }
  try {
    const voices = window.speechSynthesis.getVoices();
    return voices.some((v) => v.lang.toLowerCase().startsWith('fr'));
  } catch {
    return false;
  }
}

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function speakFrenchWithRate(
  text: string,
  rate = 0.92,
  onEnd?: () => void
): void {
  lastSpokenText = text;
  lastSpokenRate = rate;

  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    if (onEnd) onEnd();
    return;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'fr-FR';
    utterance.rate = rate;
    utterance.pitch = 1;

    const voice = getFrenchVoice();
    if (voice) {
      utterance.voice = voice;
    }

    if (onEnd) {
      utterance.onend = () => onEnd();
      utterance.onerror = () => onEnd();
    }

    window.speechSynthesis.speak(utterance);
  } catch {
    if (onEnd) onEnd();
  }
}

export function speakFrench(text: string, onEnd?: () => void): void {
  speakFrenchWithRate(text, 0.92, onEnd);
}

export function replayLastFrench(onEnd?: () => void): void {
  if (!lastSpokenText) {
    if (onEnd) onEnd();
    return;
  }
  speakFrenchWithRate(lastSpokenText, lastSpokenRate, onEnd);
}
