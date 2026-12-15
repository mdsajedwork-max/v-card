// How the phone is tilted, shared by every post-art card (-1..1 each way; each card smooths it). Browsers
// have no proximity sensor, so phone movement means device orientation. Android gives it without
// asking; iPhone needs permission, asked once, on the first tap on post art (askTilt). If refused,
// nothing else changes and it is not asked again.
export const tilt = $state({ x: 0, y: 0 });

const clamp = (v: number) => Math.max(-1, Math.min(1, v));
let listening = false;
let asked = false;

function listen() {
	if (listening) return;
	listening = true;
	addEventListener('deviceorientation', (e) => {
		if (e.gamma == null || e.beta == null) return;
		tilt.x = clamp(e.gamma / 25); // left / right
		tilt.y = clamp((e.beta - 40) / 25); // forward / back from a usual 40 degree hold
	});
}

const needsPermission = () => typeof (globalThis.DeviceOrientationEvent as unknown as { requestPermission?: unknown })?.requestPermission === 'function';

// Where no permission is needed, start at once
export function startTilt() {
	if (typeof window !== 'undefined' && 'DeviceOrientationEvent' in window && !needsPermission()) listen();
}

// iPhone: call from a tap
export async function askTilt() {
	if (asked || !needsPermission()) return;
	asked = true;
	try {
		const D = DeviceOrientationEvent as unknown as { requestPermission: () => Promise<string> };
		if ((await D.requestPermission()) === 'granted') listen();
	} catch {
		// refused or failed: taps still work
	}
}
