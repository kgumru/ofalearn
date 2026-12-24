export const canSpeak = typeof window !== "undefined" && "speechSynthesis" in window;

/** Reads English aloud with the device's own voice */
export function speakEnglish(text: string) {
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-GB";
  u.rate = 0.85;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}
