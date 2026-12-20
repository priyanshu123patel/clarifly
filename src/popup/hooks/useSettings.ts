import { useEffect, useState } from "react";

import type { Settings } from "../../shared/models/settings.model";
import SettingsService from "../../shared/services/settings.services";
import { DEFAULT_SETTINGS } from "../../shared/constants/defaultSettings";

export function useSettings() {
    const [settings, setSettings] =
        useState<Settings>(DEFAULT_SETTINGS);

    useEffect(() => {
        loadSettings();
    }, []);

    async function loadSettings() {
        const data =
            await SettingsService.getSettings();

        setSettings(data);
    }

    async function saveSettings(
        newSettings: Settings
    ) {
        setSettings(newSettings);

        await SettingsService.saveSettings(
            newSettings
        );
    }

    return {
        settings,
        saveSettings,
    };
}