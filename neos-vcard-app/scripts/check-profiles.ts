// Self-check for the profile rules. Run: node scripts/check-profiles.ts
import { activeOf, MAX_PROFILES, pushProfile, removeProfile, sharedBy, type Store } from '../src/lib/profile-rules.ts';

const ok = (cond: unknown, msg: string) => {
	if (!cond) throw new Error(`FAIL: ${msg}`);
};
const s: Store<{ id: string }> = { profiles: [{ id: 'work' }, { id: 'home' }], activeId: 'work', ties: { metal: 'home' } };

ok(sharedBy(s, 'metal').id === 'home', 'tied gear shares its profile');
ok(sharedBy(s, 'keychain').id === 'work', 'untied gear follows active');
s.activeId = 'home';
ok(sharedBy(s, 'keychain').id === 'home', 'follow active tracks a switch');

ok(pushProfile(s, { id: 'side' }) && s.activeId === 'side', 'new profile is added and active');
ok(s.profiles.length === MAX_PROFILES && !pushProfile(s, { id: 'four' }), `limit of ${MAX_PROFILES}`);

ok(removeProfile(s, 'home') && !('metal' in s.ties), 'deleting a tied profile resets the tie');
ok(sharedBy(s, 'metal').id === 'side', 'reset gear follows active');
ok(removeProfile(s, 'side') && activeOf(s).id === 'work', 'deleting the active one activates the first left');
ok(!removeProfile(s, 'work') && s.profiles.length === 1, 'last profile cannot be deleted');

console.log('OK: profile limit, switching, gear ties and delete rules');
