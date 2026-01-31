// src/services/nativeSpeech.ts
// Unified speech recognition for web (browser) and Android (Capacitor plugin)

// Only import Capacitor plugin if running on native
let SpeechRecognitionPlugin: any = null;
if (typeof window !== 'undefined' && (window as any).Capacitor && (window as any).Capacitor.isNativePlatform && (window as any).Capacitor.getPlatform() === 'android') {
  try {
    // Dynamically import Capacitor plugin
    SpeechRecognitionPlugin = require('@capacitor-community/speech-recognition');
  } catch (e) {
    // Plugin not available
    SpeechRecognitionPlugin = null;
  }
}

export async function startNativeSpeechRecognition(): Promise<string> {
  // Android native (Capacitor)
  if (typeof window !== 'undefined' && (window as any).Capacitor && (window as any).Capacitor.isNativePlatform && (window as any).Capacitor.getPlatform() === 'android' && SpeechRecognitionPlugin) {
    try {
      const { SpeechRecognition } = SpeechRecognitionPlugin;
      const hasPerm = await SpeechRecognition.hasPermission();
      if (!hasPerm.value) {
        await SpeechRecognition.requestPermission();
      }
      const result = await SpeechRecognition.start({
        language: 'en-US',
        maxResults: 1,
        prompt: 'Say the item name',
        partialResults: false,
        popup: true
      });
      return result.matches && result.matches[0] ? result.matches[0] : '';
    } catch (err) {
      throw new Error('Native speech recognition failed');
    }
  }
  // Web (browser)
  return new Promise((resolve, reject) => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      reject('Speech recognition not supported in this browser.');
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      resolve(transcript);
    };
    recognition.onerror = (event: any) => {
      reject(event.error);
    };
    recognition.start();
  });
}
