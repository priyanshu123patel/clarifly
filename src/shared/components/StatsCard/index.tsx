type Props = {
    words: number;
    readingTime: number;
};

export default function StatsCard({
    words,
    readingTime,
}: Props) {
    return (
        <div className="flex justify-between rounded-xl border p-4 text-sm">
            <span className="flex justify-center"><svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#434343"><path d="M192-240v-72h576v72H192Zm109-144 145-384h69l144 384h-67l-34-98H403l-35 98h-67Zm121-154h116l-56-158h-3l-57 158Z"/></svg>
            <div className="ml-1">{words} words</div></span>

            <span className="flex justify-center"><svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#434343"><path d="M360-816v-72h240v72H360Zm84 432h72v-240h-72v240Zm-94.92 261.49q-60.92-26.5-106.49-72.08-45.58-45.57-72.08-106.49Q144-362 144-432q0-70 26.51-130.92 26.5-60.92 72.08-106.49 45.57-45.58 106.49-72.08Q410-768 479.56-768q58.28 0 111.86 19.5T691-694l52-51 50 50-51 52q35 45 54.5 98.81T816-431.86q0 69.86-26.51 130.78-26.5 60.92-72.08 106.49-45.57 45.58-106.49 72.08Q550-96 480-96q-70 0-130.92-26.51ZM667-245q77-77 77-187t-77-187q-77-77-187-77t-187 77q-77 77-77 187t77 187q77 77 187 77t187-77ZM480-432Z"/></svg>
            <div className="ml-1"> {readingTime} sec</div></span>
        </div>
    );
}