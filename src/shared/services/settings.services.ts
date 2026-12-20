import StorageService from "../storage/storage.service";
import type { Settings } from "../models/settings.model";
import { DEFAULT_SETTINGS } from "../constants/defaultSettings";

const SETTINGS_KEY = "clarifly_settings";

class SettingsService {
    async getSettings(): Promise<Settings> {
        const settings = await StorageService.get<Settings>(SETTINGS_KEY);

        return settings ?? DEFAULT_SETTINGS;
    }

    async saveSettings(settings: Settings): Promise<void> {
        await StorageService.set(SETTINGS_KEY, settings);
    }

    async resetSettings(): Promise<void> {
        await StorageService.set(SETTINGS_KEY, DEFAULT_SETTINGS);
    }
}

export default new SettingsService();