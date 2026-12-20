import type { DictionaryEntry } from "../types/dictionary.types";

class DictionaryLoader {

    async load(letter: string): Promise<DictionaryEntry[]> {

        switch (letter.toUpperCase()) {

            case "A":
                return (await import("../data/A.json")).default as DictionaryEntry[];

            case "B":
                return (await import("../data/B.json")).default as DictionaryEntry[];

            case "C":
                return (await import("../data/C.json")).default as DictionaryEntry[];

            case "D":
                return (await import("../data/D.json")).default as DictionaryEntry[];

            case "E":
                return (await import("../data/E.json")).default as DictionaryEntry[];

            case "F":
                return (await import("../data/F.json")).default as DictionaryEntry[];

            case "G":
                return (await import("../data/G.json")).default as DictionaryEntry[];

            case "H":
                return (await import("../data/H.json")).default as DictionaryEntry[];

            case "I":
                return (await import("../data/I.json")).default as DictionaryEntry[];

            case "J":
                return (await import("../data/J.json")).default as DictionaryEntry[];

            case "K":
                return (await import("../data/K.json")).default as DictionaryEntry[];

            case "L":
                return (await import("../data/L.json")).default as DictionaryEntry[];

            case "M":
                return (await import("../data/M.json")).default as DictionaryEntry[];

            case "N":
                return (await import("../data/N.json")).default as DictionaryEntry[];

            case "O":
                return (await import("../data/O.json")).default as DictionaryEntry[];

            case "P":
                return (await import("../data/P.json")).default as DictionaryEntry[];

            case "Q":
                return (await import("../data/Q.json")).default as DictionaryEntry[];

            case "R":
                return (await import("../data/R.json")).default as DictionaryEntry[];

            case "S":
                return (await import("../data/S.json")).default as DictionaryEntry[];

            case "T":
                return (await import("../data/T.json")).default as DictionaryEntry[];

            case "U":
                return (await import("../data/U.json")).default as DictionaryEntry[];

            case "V":
                return (await import("../data/V.json")).default as DictionaryEntry[];

            case "W":
                return (await import("../data/W.json")).default as DictionaryEntry[];

            case "X":
                return (await import("../data/X.json")).default as DictionaryEntry[];

            case "Y":
                return (await import("../data/Y.json")).default as DictionaryEntry[];

            case "Z":
                return (await import("../data/Z.json")).default as DictionaryEntry[];

            default:
                return [];
        }
    }
}

export default new DictionaryLoader();