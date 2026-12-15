import { codes } from '#lib/gear.svelte.js';

// The link in every gear's NFC chip and QR; prerendered for the sample codes
export const entries = () => Object.keys(codes).map((code) => ({ code }));

export const load = ({ params }) => ({ code: params.code });
