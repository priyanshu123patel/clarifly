import SelectedTextCard from "../../../shared/components/SelectedTextCard";
import Slider from "../../../shared/components/Slider";
import StatsCard from "../../../shared/components/StatsCard";
import { useSettings } from "../../hooks/useSettings";
import ActionButtons from "../../../shared/components/ActionButtons";
import FeaturePanel from "../../../popup/components/FeaturePanel";
import TextAnalyzerService from "../../../shared/services/textAnalyzer.services";
import { useState } from "react";

export default function HomePage() {
    const [selectedText] = useState("");
    const [summarizing] = useState(false);
    // const textType = getTextType(selectedText);
    const analysis = TextAnalyzerService.analyze(selectedText);

    const {
        settings,
        saveSettings,
    } = useSettings();

    return (
        <div className="space-y-6">
            <>
                <SelectedTextCard text={selectedText} />

                <StatsCard
                    words={analysis.words}
                    readingTime={analysis.readingTime}
                />
                <p className="text-sm text-blue-500">

                    {analysis.type.toUpperCase()}

                </p>
                <ActionButtons
                    text={selectedText}
                    onSummarize={() => {}}
                    summarizing={summarizing}
                />

                <FeaturePanel
                    type={analysis.type}
                    selectedText={selectedText}
                />
            </>
            <Slider
                label="Speech Speed"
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

            <Slider
                label="Speech Pitch"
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

            <Slider
                label="Speech Volume"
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
    );
}