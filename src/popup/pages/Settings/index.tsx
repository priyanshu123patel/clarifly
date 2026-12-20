import {
    Settings,
    Volume2,
    Gauge,
    AudioLines,
    RotateCcw,
} from "lucide-react";

import Slider from "../../../shared/components/Slider";
import { useSettings } from "../../hooks/useSettings";

export default function SettingsPage() {

    const {
        settings,
        saveSettings,
    } = useSettings();

    function resetSpeechSettings() {
        saveSettings({
            ...settings,
            speechRate: 1,
            speechPitch: 1,
            speechVolume: 1,
        });
    }

    return (
        <div className="space-y-4">

            {/* Header */}

            <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border">
                    <Settings size={21} strokeWidth={1.8} />
                </div>

                <div>
                    <h2 className="text-xl font-semibold">
                        Settings
                    </h2>

                    <p className="text-xs opacity-60">
                        Customize your Clarifly experience
                    </p>
                </div>

            </div>


            {/* Speech Settings */}

            <section className="overflow-hidden rounded-xl border">

                {/* Section Header */}

                <div className="flex items-center gap-3 p-4">

                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border">
                        <Volume2 size={19} strokeWidth={1.8} />
                    </div>

                    <div className="min-w-0">
                        <h3 className="text-sm font-semibold">
                            Speech
                        </h3>

                        <p className="text-xs opacity-60">
                            Customize how Clarifly speaks
                        </p>
                    </div>

                </div>


                {/* Speed */}

                <div className="border-t px-4 py-3">

                    <div className="flex items-center justify-between gap-3">

                        <div className="flex min-w-0 items-center gap-2">

                            <Gauge
                                size={16}
                                className="shrink-0 opacity-70"
                            />

                            <div className="min-w-0">

                                <p className="text-sm font-medium">
                                    Speech Speed
                                </p>

                                <p className="truncate text-xs opacity-50">
                                    Control speaking speed
                                </p>

                            </div>

                        </div>

                        <span className="shrink-0 rounded-md border px-2 py-1 text-xs font-medium">
                            {settings.speechRate.toFixed(1)}x
                        </span>

                    </div>

                    <div className="mt-2">
                        <Slider
                            label=""
                            value={settings.speechRate}
                            min={0.5}
                            max={2}
                            step={0.1}
                            onChange={(value) =>
                                saveSettings({
                                    ...settings,
                                    speechRate: value,
                                })
                            }
                        />
                    </div>

                </div>


                {/* Pitch */}

                <div className="border-t px-4 py-3">

                    <div className="flex items-center justify-between gap-3">

                        <div className="flex min-w-0 items-center gap-2">

                            <AudioLines
                                size={16}
                                className="shrink-0 opacity-70"
                            />

                            <div className="min-w-0">

                                <p className="text-sm font-medium">
                                    Speech Pitch
                                </p>

                                <p className="truncate text-xs opacity-50">
                                    Adjust voice pitch
                                </p>

                            </div>

                        </div>

                        <span className="shrink-0 rounded-md border px-2 py-1 text-xs font-medium">
                            {settings.speechPitch.toFixed(1)}
                        </span>

                    </div>

                    <div className="mt-2">
                        <Slider
                            label=""
                            value={settings.speechPitch}
                            min={0}
                            max={2}
                            step={0.1}
                            onChange={(value) =>
                                saveSettings({
                                    ...settings,
                                    speechPitch: value,
                                })
                            }
                        />
                    </div>

                </div>


                {/* Volume */}

                <div className="border-t px-4 py-3">

                    <div className="flex items-center justify-between gap-3">

                        <div className="flex min-w-0 items-center gap-2">

                            <Volume2
                                size={16}
                                className="shrink-0 opacity-70"
                            />

                            <div className="min-w-0">

                                <p className="text-sm font-medium">
                                    Speech Volume
                                </p>

                                <p className="truncate text-xs opacity-50">
                                    Control speech volume
                                </p>

                            </div>

                        </div>

                        <span className="shrink-0 rounded-md border px-2 py-1 text-xs font-medium">
                            {Math.round(
                                settings.speechVolume * 100
                            )}%
                        </span>

                    </div>

                    <div className="mt-2">
                        <Slider
                            label=""
                            value={settings.speechVolume}
                            min={0}
                            max={1}
                            step={0.1}
                            onChange={(value) =>
                                saveSettings({
                                    ...settings,
                                    speechVolume: value,
                                })
                            }
                        />
                    </div>

                </div>

            </section>


            {/* Reset */}

            <button
                type="button"
                onClick={resetSpeechSettings}
                className="flex w-full items-center justify-center gap-2 rounded-xl border p-2.5 text-sm font-medium hover:bg-gray-100 cursor-pointer"
            >
                <RotateCcw
                    size={16}
                    strokeWidth={1.8}
                />

                Reset speech settings
            </button>


            {/* Info */}

            <div className="rounded-xl border p-3">

                <p className="text-xs leading-5 opacity-60">
                    Your speech preferences are saved automatically
                    and used whenever Clarifly speaks text.
                </p>

            </div>

        </div>
    );
}