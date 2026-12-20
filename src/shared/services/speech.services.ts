import SettingsService from "./settings.services";

const LANGUAGE_MAP: Record<string, string> = {
    en: "en-IN",
    hi: "hi-IN",
    gu: "gu-IN",
};

class SpeechService {

    private async getVoices(
        speech: SpeechSynthesis
    ): Promise<SpeechSynthesisVoice[]> {

        const voices = speech.getVoices();

        if (voices.length > 0) {
            return voices;
        }

        await new Promise<void>((resolve) => {
            const handleVoicesChanged = () => {
                resolve();
            };

            speech.addEventListener(
                "voiceschanged",
                handleVoicesChanged,
                { once: true }
            );

            window.setTimeout(resolve, 250);
        });

        return speech.getVoices();
    }

    async speak(
        text: string,
        language?: string,
        onStart?: () => void,
        onEnd?: () => void
    ): Promise<boolean> {

        if (!text.trim()) {
            return false;
        }

        const settings =
            await SettingsService.getSettings();

        const speech =
            window.speechSynthesis;

        speech.cancel();

        const voices =
            await this.getVoices(speech);

        const languageCode =
            language ? (LANGUAGE_MAP[language] ?? language) : navigator.language;

        const normalizedLanguage =
            languageCode.toLowerCase();

        let matchingVoice =
            voices.find(
                (voice) =>
                    voice.lang.toLowerCase() ===
                    normalizedLanguage
            );

        if (!matchingVoice) {
            matchingVoice =
                voices.find(
                    (voice) => voice.default
                ) ?? voices[0];
        }

        if (!matchingVoice) {

            console.warn(
                `No speech voice available for ${languageCode}`
            );

            alert(
                `Speech for ${languageCode} is not available on this device.`
            );

            return false;
        }

        const utterance =
            new SpeechSynthesisUtterance(text);

        utterance.lang =
            matchingVoice.lang;

        utterance.voice =
            matchingVoice;

        utterance.rate =
            settings.speechRate;

        utterance.pitch =
            settings.speechPitch;

        utterance.volume =
            settings.speechVolume;

        utterance.onstart = () => {
            onStart?.();
        };

        utterance.onend = () => {
            onEnd?.();
        };

        utterance.onerror = () => {
            onEnd?.();
        };

        speech.speak(utterance);

        return true;
    }

    stop() {

        window.speechSynthesis.cancel();
    }

    isSpeaking(): boolean {

        return window.speechSynthesis.speaking;
    }
}

export default new SpeechService(); 