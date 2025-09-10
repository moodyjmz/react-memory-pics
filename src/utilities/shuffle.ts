/* Durstenfeld shuffle */
export function shuffle<T>(arr: readonly T[]): T[] {
    const result = arr.slice();
    for (let i = result.length - 1; i >= 1; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        // use destructing to reduce code
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}
