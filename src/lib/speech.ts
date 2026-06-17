/**
 * Thin wrapper around the Web Speech API so listening exercises can speak the
 * target language out loud. No-ops gracefully where unsupported.
 */
export function speak(text: string, locale = "en-US"): void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = locale;
    utterance.rate = 0.9;
    const match = window.speechSynthesis
      .getVoices()
      .find((v) => v.lang?.toLowerCase().startsWith(locale.slice(0, 2)));
    if (match) utterance.voice = match;
    window.speechSynthesis.speak(utterance);
  } catch {
    // ignore unsupported environments
  }
}
