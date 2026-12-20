import { useEffect, useState } from "react";

import useTranslation from "../../../hooks/useTranslation";
import useLanguageDetection from "../../../hooks/useLanguageDetection";

import {
    SUPPORTED_LANGUAGES,
} from "../types/translation.types";

import type {
    SupportedLanguage,
} from "../types/translation.types";

import TranslationCard from "./TranslationCard";

type Props = {
    text: string;
    pageLanguage: string | null;
};

export default function TranslationPanel({
    text,
    pageLanguage,
}: Props) {

    const [sourceLanguage, setSourceLanguage] =
        useState<SupportedLanguage>("en");

    const [targetLanguage, setTargetLanguage] =
        useState<SupportedLanguage>("hi");

    const {
        result: detectedLanguage,
        loading: detectingLanguage,
        error: detectionError,
    } = useLanguageDetection(
        text,
        pageLanguage
    );
    
    useEffect(() => {

        if (!detectedLanguage?.language) {
            return;
        }

        const detected =
            detectedLanguage.language as SupportedLanguage;

        const supported =
            SUPPORTED_LANGUAGES.some(
                (language) => language.code === detected
            );

        if (!supported) {
            return;
        }

        setSourceLanguage(detected);

    }, [detectedLanguage]);

    const {
        result,
        loading,
        error,
        translate,
        clear,
    } = useTranslation();

    async function handleTranslate() {

        if (sourceLanguage === targetLanguage) {
            return;
        }

        await translate(
            text,
            sourceLanguage,
            targetLanguage
        );
    }

    function handleSwapLanguages() {
        clear();
        setSourceLanguage(targetLanguage);
        setTargetLanguage(sourceLanguage);
    }

    if (!text.trim()) {
        return null;
    }

    const sameLanguage =
        sourceLanguage === targetLanguage;

    return (
        <div className="space-y-4 rounded-xl border p-4">

            {/* Header */}

            <h2 className="flex font-semibold">

                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    height="20px"
                    viewBox="0 -960 960 960"
                    width="20px"
                    fill="#434343"
                >
                    <path d="m488-96 171-456h82L912-96h-79l-41-117H608L567-96h-79ZM169-216l-50-51 192-190q-36-38-67-79t-54-89h82q18 32 36 54.5t52 60.5q38-42 70-87.5t52-98.5H48v-72h276v-96h72v96h276v72H558q-21 69-61 127.5T409-457l91 90-28 74-112-112-191 189Zm463-63h136l-66-189-70 189Z" />
                </svg>

                <span className="ml-2">
                    Translation
                </span>

            </h2>

            {/* Language Detection */}

            {detectingLanguage && (
                <p className="flex text-xs opacity-60">
                    <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#434343"><path d="M765-144 526-383q-30 22-65.79 34.5-35.79 12.5-76.18 12.5Q284-336 214-406t-70-170q0-100 70-170t170-70q100 0 170 70t70 170.03q0 40.39-12.5 76.18Q599-464 577-434l239 239-51 51ZM384-408q70 0 119-49t49-119q0-70-49-119t-119-49q-70 0-119 49t-49 119q0 70 49 119t119 49Z" /></svg> Detecting language...
                </p>
            )}

            {detectedLanguage && (
                <p className="text-xs opacity-60">
                    Detected: {detectedLanguage.language}
                    {" "}
                    ({Math.round(
                        detectedLanguage.confidence * 100
                    )}%)
                </p>
            )}

            {detectionError && (
                <p className="text-xs">
                    <p className="rounded-lg flex border p-2 text-xs text-red-600">
                        <svg xmlns="http://www.w3.org/2000/svg" height="38px" viewBox="0 -960 960 960" width="38px" fill="#EA3323" className="mr-2"><path d="M505.5-298.29q10.5-10.29 10.5-25.5t-10.29-25.71q-10.29-10.5-25.5-10.5t-25.71 10.29q-10.5 10.29-10.5 25.5t10.29 25.71q10.29 10.5 25.5 10.5t25.71-10.29ZM444-432h72v-240h-72v240Zm36.28 336Q401-96 331-126t-122.5-82.5Q156-261 126-330.96t-30-149.5Q96-560 126-629.5q30-69.5 82.5-122T330.96-834q69.96-30 149.5-30t149.04 30q69.5 30 122 82.5T834-629.28q30 69.73 30 149Q864-401 834-331t-82.5 122.5Q699-156 629.28-126q-69.73 30-149 30Zm-.28-72q130 0 221-91t91-221q0-130-91-221t-221-91q-130 0-221 91t-91 221q0 130 91 221t221 91Zm0-312Z" /></svg> {detectionError} </p>
                </p>
            )}

            {/* Language Selection */}

            <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-2">

                {/* Source */}

                <div>

                    <label className="mb-1 block text-xs opacity-60">
                        From
                    </label>

                    <select
                        value={sourceLanguage}
                        onChange={(event) =>
                            setSourceLanguage(
                                event.target.value as SupportedLanguage
                            )
                        }
                        className="w-full rounded-lg border p-2"
                    >
                        {SUPPORTED_LANGUAGES.map((language) => (
                            <option
                                key={language.code}
                                value={language.code}
                            >
                                {language.name}
                            </option>
                        ))}
                    </select>

                </div>

                {/* Swap */}

                <button
                    type="button"
                    onClick={handleSwapLanguages}
                    disabled={loading || detectingLanguage}
                    className="mb-0.5 px-3 py-2 rounded-lg cursor-pointer hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
                    title="Swap languages"
                    aria-label="Swap languages"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#434343"><path d="M288-168 96-360l192-192 51 51-105 105h294v72H234l105 105-51 51Zm384-240-51-51 105-105H432v-72h294L621-741l51-51 192 192-192 192Z" /></svg>

                </button>

                {/* Target */}

                <div>

                    <label className="mb-1 block text-xs opacity-60">
                        To
                    </label>

                    <select
                        value={targetLanguage}
                        onChange={(event) => {

                            const selected =
                                event.target.value as SupportedLanguage;

                            if (selected === sourceLanguage) {
                                return;
                            }

                            setTargetLanguage(selected);
                        }}
                        className="w-full rounded-lg border p-2"
                    >
                        {SUPPORTED_LANGUAGES.map((language) => (
                            <option
                                key={language.code}
                                value={language.code}
                                disabled={language.code === sourceLanguage}
                            >
                                {language.name}
                            </option>
                        ))}
                    </select>

                </div>

            </div>

            {/* Same Language Warning */}

            {sameLanguage && (
                <p className="rounded-lg flex border p-2 text-xs text-red-600">
                    <svg xmlns="http://www.w3.org/2000/svg" height="38px" viewBox="0 -960 960 960" width="38px" fill="#EA3323" className="mr-2"><path d="M505.5-298.29q10.5-10.29 10.5-25.5t-10.29-25.71q-10.29-10.5-25.5-10.5t-25.71 10.29q-10.5 10.29-10.5 25.5t10.29 25.71q10.29 10.5 25.5 10.5t25.71-10.29ZM444-432h72v-240h-72v240Zm36.28 336Q401-96 331-126t-122.5-82.5Q156-261 126-330.96t-30-149.5Q96-560 126-629.5q30-69.5 82.5-122T330.96-834q69.96-30 149.5-30t149.04 30q69.5 30 122 82.5T834-629.28q30 69.73 30 149Q864-401 834-331t-82.5 122.5Q699-156 629.28-126q-69.73 30-149 30Zm-.28-72q130 0 221-91t91-221q0-130-91-221t-221-91q-130 0-221 91t-91 221q0 130 91 221t221 91Zm0-312Z" /></svg> Source and target languages are the same.
                    Choose a different target language.
                </p>
            )}

            {/* Translate Button */}

            <button
                type="button"
                onClick={handleTranslate}
                disabled={
                    loading ||
                    detectingLanguage ||
                    !text.trim() ||
                    sameLanguage
                }
                className="w-full rounded-lg border p-2 font-medium disabled:cursor-not-allowed disabled:opacity-50"
            >
                {loading
                    ? "Translating..."
                    : <div className="flex align-middle justify-center disabled:cursor-not-allowed"><svg
                        xmlns="http://www.w3.org/2000/svg"
                        height="20px"
                        viewBox="0 -960 960 960"
                        width="20px"
                        fill="#434343"
                    >
                        <path d="m488-96 171-456h82L912-96h-79l-41-117H608L567-96h-79ZM169-216l-50-51 192-190q-36-38-67-79t-54-89h82q18 32 36 54.5t52 60.5q38-42 70-87.5t52-98.5H48v-72h276v-96h72v96h276v72H558q-21 69-61 127.5T409-457l91 90-28 74-112-112-191 189Zm463-63h136l-66-189-70 189Z" />
                    </svg><div> Translate</div></div>}
            </button>

            {/* Translation Error */}

            {error && (
                <div className="rounded-lg border p-3 text-sm">
                    <p className="rounded-lg flex border p-2 text-xs text-red-600">
                        <svg xmlns="http://www.w3.org/2000/svg" height="38px" viewBox="0 -960 960 960" width="38px" fill="#EA3323" className="mr-2"><path d="M505.5-298.29q10.5-10.29 10.5-25.5t-10.29-25.71q-10.29-10.5-25.5-10.5t-25.71 10.29q-10.5 10.29-10.5 25.5t10.29 25.71q10.29 10.5 25.5 10.5t25.71-10.29ZM444-432h72v-240h-72v240Zm36.28 336Q401-96 331-126t-122.5-82.5Q156-261 126-330.96t-30-149.5Q96-560 126-629.5q30-69.5 82.5-122T330.96-834q69.96-30 149.5-30t149.04 30q69.5 30 122 82.5T834-629.28q30 69.73 30 149Q864-401 834-331t-82.5 122.5Q699-156 629.28-126q-69.73 30-149 30Zm-.28-72q130 0 221-91t91-221q0-130-91-221t-221-91q-130 0-221 91t-91 221q0 130 91 221t221 91Zm0-312Z" /></svg> {error} </p>
                </div>
            )}

            {/* Translation Result */}

            {result && (
                <TranslationCard text={text} result={result} />
            )}

        </div>
    );
}