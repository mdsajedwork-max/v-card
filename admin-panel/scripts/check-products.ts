// Self-check for the Products catalogue rules. Run: node scripts/check-products.ts
import { blank, contrast, withoutProduct, move, SEED, SEED_SHOP, validate, type Product } from '../src/lib/products.ts';

const ok = (cond: unknown, msg: string) => {
	if (!cond) throw new Error(`FAIL: ${msg}`);
};

// Seed
ok(SEED.length === 9, 'nine products');
ok(SEED.filter((p) => p.type === 'card').length === 5 && SEED.filter((p) => p.type === 'tag').length === 2 && SEED.filter((p) => p.type === 'keychain').length === 2, 'five cards, two tags, two keychains');
ok(SEED.map((p) => p.price).join() === '1200,2500,1200,2500,1800,450,450,650,650', 'app prices');
ok(SEED.every((p) => Object.keys(validate(p)).length === 0), 'every seed product is valid, faces included');
ok(SEED.every((p) => p.text.en.name && p.text.bn.name), 'names in both languages');

// Contrast (WCAG)
ok(Math.abs(contrast('#000000', '#ffffff') - 21) < 0.01, 'black on white is 21:1');
ok(contrast('#fff3e8', '#151515') >= 4.5, 'cream on matte passes');
ok(contrast('#ffd3ae', '#ffc24d') < 4.5, 'peach on sun fails');

// Validation
const c = blank('card', 'new-1');
const e1 = validate(c);
ok(e1.name_en === 'required' && e1.name_bn === 'required' && e1.price === 'price', 'blank card: names and price required');
const good: Product = { ...c, price: 2200, text: { en: { ...c.text.en, name: 'Ocean' }, bn: { ...c.text.bn, name: 'ওশান' } }, face: { bg: '#0b3d5c', ink: '#fff3e8', logo: 'brand', texture: 'metal' } };
ok(Object.keys(validate(good)).length === 0, 'Ocean card is valid');
ok(validate({ ...good, face: { ...good.face!, bg: '#ffc24d', ink: '#ffd3ae' } }).ink === 'contrast', 'low ink contrast blocks saving');
ok(validate({ ...good, face: { ...good.face!, bg: '#f3924d', ink: '#0a0a0a', logo: 'brand' } }).logo === 'contrast', 'orange logo on orange blocks saving');
ok(validate({ ...good, face: { ...good.face!, bg: '#0b3d5' } }).bg === 'hex', 'bad hex');
ok(validate({ ...good, price: 12.5 }).price === 'price' && validate({ ...good, price: 0 }).price === 'price', 'whole taka, above zero');
ok(validate({ ...blank('tag', 't'), price: 300, colour: 'red', text: good.text }).colour === 'hex', 'tag colour must be hex');

// Gear shop
ok(move(['a', 'b', 'c'], 0, 1).join('') === 'bac' && move(['a'], 0, -1).join('') === 'a', 'move');
ok(SEED_SHOP.length === 9, 'the shop shows all nine');

ok(!withoutProduct(SEED_SHOP, 'card-matte').some((s) => s.id === 'card-matte'), 'retiring drops a product from the shop');

console.log('check-products: all passed');

// Uploaded SVG design: required once chosen, and it switches the colour checks off
const svgCard = { ...good, face: { ...good.face!, bg: '#ffc24d', ink: '#ffd3ae' } };
ok(validate({ ...svgCard, design: '' }).design === 'required', 'chosen SVG design must be uploaded');
ok(Object.keys(validate({ ...svgCard, design: 'data:image/svg+xml;base64,PHN2Zy8+' })).length === 0, 'an uploaded design skips colour contrast');
