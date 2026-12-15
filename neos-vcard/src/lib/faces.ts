// Faces from /profiles.svg: one 671x400 sheet with 15 faces on a 5x3 grid. faceStyle(k) is an inline
// background that shows face k filling a square element (round it with border-radius).
export const FACES = 15;
const S = 96; // crop square around a face circle (r ~46.6)

export const faceStyle = (k: number) => {
	const x = 87.17 + 124.18 * (k % 5) - S / 2;
	const y = 79.05 + 120.7 * Math.floor(k / 5) - S / 2;
	return `background:url(/profiles.svg) ${(x / (671.081 - S)) * 100}% ${(y / (400 - S)) * 100}% / ${(671.081 / S) * 100}% auto`;
};
