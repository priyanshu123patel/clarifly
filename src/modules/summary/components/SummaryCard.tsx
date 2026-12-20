import { useState } from "react";

import type { SummaryResult } from "../types/summary.types";

type Props = {
    result: SummaryResult;
};

export default function SummaryCard({
    result,
}: Props) {

    const [copied, setCopied] = useState(false);

    async function handleCopy() {

        try {

            await navigator.clipboard.writeText(
                result.summary
            );

            setCopied(true);

            setTimeout(() => {
                setCopied(false);
            }, 1500);

        } catch {
            setCopied(false);
        }
    }

    const originalWords =
        result.originalText
            .trim()
            .split(/\s+/)
            .filter(Boolean)
            .length;

    const summaryWords =
        result.summary
            .trim()
            .split(/\s+/)
            .filter(Boolean)
            .length;

    return (
        <div className="space-y-3 rounded-xl border p-4">

            <div className="flex items-center justify-between">

                <h3 className="flex font-semibold">

                    <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#434343"><path d="M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h440l200 200v440q0 33-23.5 56.5T760-120H200Zm0-80h560v-400H600v-160H200v560Zm40-80h480v-80H240v80Zm0-160h480v-80H240v80Zm0-160h280v-80H240v80Z" /></svg>
                    Summary
                </h3>

                <button
                    type="button"
                    onClick={handleCopy}
                    className="rounded-md border px-2 py-1 text-xs"
                >
                    {copied
                        ? <div className="flex items-center gap-1">
                            <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#434343"><path d="M389-267 195-460l51-52 143 143 325-324 51 51-376 375Z"/></svg>
                            Copied
                        </div>
                        : <div className="flex items-center gap-1">
                        <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#434343"><path d="M360-240q-29.7 0-50.85-21.15Q288-282.3 288-312v-480q0-29.7 21.15-50.85Q330.3-864 360-864h384q29.7 0 50.85 21.15Q816-821.7 816-792v480q0 29.7-21.15 50.85Q773.7-240 744-240H360Zm0-72h384v-480H360v480ZM216-96q-29.7 0-50.85-21.15Q144-138.3 144-168v-552h72v552h456v72H216Zm144-216v-480 480Z"/></svg>
                          Copy </div>}
                </button>

            </div>

            <p className="text-sm leading-6">
                {result.summary}
            </p>

            <div className="flex gap-3 text-xs opacity-60">

                <span>
                    Original: {originalWords} words
                </span>

                <span>
                    Summary: {summaryWords} words
                </span>

            </div>

        </div>
    );
}