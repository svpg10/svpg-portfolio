// The clip that opens the fun side. play() has to run inside the click, or the browser blocks the sound.
export const tiger = new Audio('/media/tiger.mp3');
export const roar = () => { tiger.currentTime = 0; tiger.play().catch(() => {}); };

export const CUE = 4.64; // seconds: "mouth!", when the jaws snap shut
export const PEAK = 7.2; // the loudest point, when the stickers burst onto the page
export const WORDS: [number, string][] = [[0, 'You'], [0.24, 'cannot'], [0.72, 'reason'], [1.36, 'with'], [1.78, 'a'], [2, 'tiger'], [2.4, 'when'], [3.26, 'your'], [3.48, 'head'], [3.86, 'is'], [4.14, 'in'], [4.32, 'its'], [4.64, 'mouth!']];
