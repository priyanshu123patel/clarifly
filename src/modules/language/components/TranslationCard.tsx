import { useState } from "react"; import {
    SUPPORTED_LANGUAGES,
} from "../types/translation.types";

import type {
    TranslationResult,
} from "../types/translation.types";
import SpeechService from "../../../shared/services/speech.services";
import { copyToClipboard } from "../../../shared/utils/copyToClipboard";

type Props = {
    text: string;
    result: TranslationResult;
};

export default function TranslationCard({ text, result }: Props) {

    const [copiedoriginal, setCopiedOrigin] = useState(false);
    const [copiedtranslation, setCopiedTranslate] = useState(false);

    const [speaking, setSpeaking] = useState<
        "original" | "translation" | null
    >(null);

    async function handleCopyOrigin() {
        const copied = await copyToClipboard(text);

        if (copied) {
            setCopiedOrigin(true);

            setTimeout(() => {
                setCopiedOrigin(false);
            }, 1500);
        }
    }

    async function handleCopyTranslate() {
        const copied = await copyToClipboard(
            result.translatedText
        );

        if (copied) {
            setCopiedTranslate(true);

            setTimeout(() => {
                setCopiedTranslate(false);
            }, 1500);
        }
    }

    function handleSpeak() {

        if (speaking === "original") {
            SpeechService.stop();
            setSpeaking(null);
            return;
        }

        if (!text.trim()) {
            alert("No text selected!");
            return;
        }

        SpeechService.speak(
            text,
            result.sourceLanguage,
            () => {
                setSpeaking("original");
            },
            () => {
                setSpeaking(null);
            }
        );
    }

    function handleSpeaktranslation() {

        if (speaking === "translation") {
            SpeechService.stop();
            setSpeaking(null);
            return;
        }

        if (!result.translatedText.trim()) {
            alert("No text selected!");
            return;
        }

        SpeechService.speak(
            result.translatedText,
            result.targetLanguage,
            () => {
                setSpeaking("translation");
            },
            () => {
                setSpeaking(null);
            }
        );
    }

    function getLanguageName(code: string) {
    return (
        SUPPORTED_LANGUAGES.find(
            (language) => language.code === code
        )?.name ?? code
    );
}

    return (
        <div className="space-y-3 rounded-xl border p-4">
            <div className="flex items-center justify-between">
                <h3 className="font-semibold">
                    Translation
                </h3>
                <div className="flex mr-2 gap-1 text-xs opacity-60">
                    <span>{getLanguageName(result.sourceLanguage)}</span>
                    <span>→</span>
                    <span>{getLanguageName(result.targetLanguage)}</span>
                </div>
            </div>
            <div>
                <div className="mb-1 flex items-center justify-between">
                    <p className="mb-1 text-xs opacity-60">
                        Original
                    </p>
                    <div className="flex">
                        <button
                            type="button"
                            onClick={handleCopyOrigin}
                            className="rounded-md flex px-1 py-1 text-xs hover:bg-gray-200 cursor-pointer"
                            title="Copy to clipboard"
                        >
                            {copiedoriginal
                                ? <div className="flex"><svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#434343"><path d="M389-267 195-460l51-52 143 143 325-324 51 51-376 375Z" /></svg> Copied</div>
                                : <><svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#434343"><path d="M360-240q-29.7 0-50.85-21.15Q288-282.3 288-312v-480q0-29.7 21.15-50.85Q330.3-864 360-864h384q29.7 0 50.85 21.15Q816-821.7 816-792v480q0 29.7-21.15 50.85Q773.7-240 744-240H360Zm0-72h384v-480H360v480ZM216-96q-29.7 0-50.85-21.15Q144-138.3 144-168v-552h72v552h456v72H216Zm144-216v-480 480Z" /></svg>
                                </>}
                        </button>
                        <button
                            onClick={handleSpeak}
                            className="rounded-lg flex px-1 py-1 justify-center cursor-pointer hover:bg-gray-200"
                            title={speaking === "original" ? "Stop" : "Speak"}
                        >
                            {speaking === "original" ? (
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    height="22px"
                                    viewBox="0 -960 960 960"
                                    width="22px"
                                    fill="#434343"
                                >
                                    <path d="M320-320h320v-320H320v320Z" />
                                </svg>
                            ) : (
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    height="22px"
                                    viewBox="0 -960 960 960"
                                    width="22px"
                                    fill="#434343"
                                >
                                    <path d="M552-152v-75q86-23 139-93.26 53-70.25 53-159.5 0-89.24-53.5-158.74Q637-708 552-734v-75q116 25 190 117t74 211q0 119-73.5 211.5T552-152ZM144-385v-192h144l192-192v576L288-385H144Zm408 55v-302q45.12 20.4 70.56 61.2Q648-530 648-480.52q0 48.52-25.44 89.23Q597.12-350.59 552-330ZM408-595l-90 90H216v48h102l90 90v-228Zm-91 113Z" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
                <p className="text-sm leading-6">
                    {result.originalText}
                </p>
            </div>

            <div>
                <div className="mb-1 flex items-center justify-between">

                    <p className="text-xs opacity-60">
                        Translated
                    </p>

                    <div className="flex"><button
                        type="button"
                        onClick={handleCopyTranslate}
                        className="rounded-md flex px-1 py-1 text-xs hover:bg-gray-200 cursor-pointer"
                        title="Copy to clipboard"
                    >
                        {copiedtranslation
                            ? <div className="flex"><svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#434343"><path d="M389-267 195-460l51-52 143 143 325-324 51 51-376 375Z" /></svg> Copied</div>
                            : <><svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#434343"><path d="M360-240q-29.7 0-50.85-21.15Q288-282.3 288-312v-480q0-29.7 21.15-50.85Q330.3-864 360-864h384q29.7 0 50.85 21.15Q816-821.7 816-792v480q0 29.7-21.15 50.85Q773.7-240 744-240H360Zm0-72h384v-480H360v480ZM216-96q-29.7 0-50.85-21.15Q144-138.3 144-168v-552h72v552h456v72H216Zm144-216v-480 480Z" /></svg>
                            </>}
                    </button><button
                        onClick={handleSpeaktranslation}
                        className="rounded-lg flex px-1 py-1 justify-center cursor-pointer hover:bg-gray-200"
                        title={speaking === "translation" ? "Stop" : "Speak"}
                    >
                            {speaking === "translation" ? (
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    height="22px"
                                    viewBox="0 -960 960 960"
                                    width="22px"
                                    fill="#434343"
                                >
                                    <path d="M320-320h320v-320H320v320Z" />
                                </svg>
                            ) : (
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    height="22px"
                                    viewBox="0 -960 960 960"
                                    width="22px"
                                    fill="#434343"
                                >
                                    <path d="M552-152v-75q86-23 139-93.26 53-70.25 53-159.5 0-89.24-53.5-158.74Q637-708 552-734v-75q116 25 190 117t74 211q0 119-73.5 211.5T552-152ZM144-385v-192h144l192-192v576L288-385H144Zm408 55v-302q45.12 20.4 70.56 61.2Q648-530 648-480.52q0 48.52-25.44 89.23Q597.12-350.59 552-330ZM408-595l-90 90H216v48h102l90 90v-228Zm-91 113Z" />
                                </svg>
                            )}
                        </button>
                    </div>

                </div>

                <p className="text-sm leading-6">
                    {result.translatedText}
                </p>
            </div>


        </div>
    );
}