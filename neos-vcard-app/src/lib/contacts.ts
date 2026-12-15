// ponytail: mock saved contacts, replace with the API when there is a backend.
import type { Face } from '#lib/faces.js';
import type { Finish, Texture } from '#lib/NfcCard.svelte';
import type { LinkKind } from '#lib/links.js';

// Ways to reach a contact. Each contact lists the ones they shared; a row shows them, two at most.
export type Channel = 'call' | 'whatsapp' | 'email' | 'linkedin';

export type Contact = {
	id: string;
	name: string;
	occupation: string;
	city: string;
	phone?: string; // display form, e.g. +880 1712-345678; for call and whatsapp
	email?: string;
	linkedin?: string; // profile handle, linkedin.com/in/<handle>
	reach: Channel[]; // 1 or 2 channels the contact shared
	// Their V Card's design; none for someone with no card (their profile shows the virtual card)
	finish?: Finish;
	texture?: Texture;
	face: Face; // avatar index into profiles.svg (0-14), or a photo
	others?: Other[]; // the person's other profiles, besides this one (their default)
};

// Another profile of the same person: its own job, card and ways to reach, a label ("Tutoring"), and
// whether they let people who save them see it. Its bio, area and links live in details, by its id.
export type Other = Omit<Contact, 'others'> & { label: string; visibility: 'public' | 'hidden' };

export const contacts: Contact[] = [
	{ id: 'c1', face: 0, name: 'Tahmid Rahman', occupation: 'Product Lead', city: 'Dhaka', phone: '+880 1712-345678', reach: ['call', 'whatsapp'], finish: 'matte', texture: 'pvc' },
	{ id: 'c2', face: 6, name: 'Farzana Akter', occupation: 'Doctor', city: 'Sylhet', phone: '+880 1812-345678', reach: ['call', 'whatsapp'], finish: 'ember', texture: 'metal' },
	{ id: 'c3', face: 3, name: 'Arif Hossain', occupation: 'Sales Manager', city: 'Dhaka', email: 'arif.hossain@example.com', linkedin: 'arif-hossain', reach: ['email', 'linkedin'], finish: 'peach', texture: 'pvc', others: [{ id: 'c3b', label: 'Personal', visibility: 'hidden', face: 3, name: 'Arif Hossain', occupation: 'Weekend cyclist', city: 'Dhaka', email: 'arif.rides@example.com', reach: ['email'], finish: 'matte', texture: 'pvc' }] },
	{ id: 'c4', face: 8, name: 'Sabbir Ahmed', occupation: 'Founder', city: 'Khulna', phone: '+880 1612-345678', reach: ['call'], finish: 'sun', texture: 'metal' },
	{ id: 'c5', face: 11, name: 'Nusrat Jahan', occupation: 'Architect', city: 'Chattogram', email: 'nusrat.jahan@example.com', reach: ['email'] },
	{ id: 'c6', face: 2, name: 'Ayesha Siddiqua', occupation: 'Designer', city: 'Dhaka', phone: '+880 1312-345678', reach: ['whatsapp'], finish: 'matte', texture: 'metal' },
	{ id: 'c7', face: 13, name: 'Rakib Hasan', occupation: 'Software Engineer', city: 'Rajshahi', email: 'rakib.hasan@example.com', linkedin: 'rakib-hasan', reach: ['linkedin', 'email'], finish: 'sun', texture: 'bamboo' },
	{ id: 'c8', face: 5, name: 'Mehnaz Chowdhury', occupation: 'Lawyer', city: 'Dhaka', phone: '+880 1711-223344', email: 'mehnaz.chowdhury@example.com', reach: ['whatsapp', 'email'], finish: 'peach', texture: 'bamboo' },
	{ id: 'c9', face: 1, name: 'Anika Tabassum', occupation: 'Teacher', city: 'Rajshahi', phone: '+880 1720-345100', reach: ['call', 'whatsapp'], finish: 'matte', texture: 'pvc', others: [{ id: 'c9b', label: 'Tutoring', visibility: 'public', face: 1, name: 'Anika Tabassum', occupation: 'Maths tutor', city: 'Rajshahi', phone: '+880 1720-345101', reach: ['whatsapp'], finish: 'sun', texture: 'pvc' }] },
	{ id: 'c10', face: 5, name: 'Badhon Sarkar', occupation: 'Photographer', city: 'Dhaka', phone: '+880 1821-353019', email: 'badhon.sarkar@example.com', reach: ['call', 'email'], finish: 'ember', texture: 'pvc' },
	{ id: 'c11', face: 9, name: 'Bushra Haque', occupation: 'Pharmacist', city: 'Khulna', email: 'bushra.haque@example.com', linkedin: 'bushra-haque', reach: ['email', 'linkedin'], finish: 'peach', texture: 'pvc' },
	{ id: 'c12', face: 13, name: 'Chandan Das', occupation: 'Accountant', city: 'Sylhet', phone: '+880 1623-368857', reach: ['call'], finish: 'sun', texture: 'pvc' },
	{ id: 'c13', face: 2, name: 'Dilruba Yasmin', occupation: 'HR Manager', city: 'Dhaka', email: 'dilruba.yasmin@example.com', reach: ['email'] },
	{ id: 'c14', face: 6, name: 'Dipu Mia', occupation: 'Electrician', city: 'Gazipur', phone: '+880 1325-384695', reach: ['whatsapp'] },
	{ id: 'c15', face: 10, name: 'Emon Khan', occupation: 'Marketing Lead', city: 'Dhaka', email: 'emon.khan@example.com', linkedin: 'emon-khan', reach: ['linkedin', 'email'], finish: 'ember', texture: 'metal' },
	{ id: 'c16', face: 14, name: 'Fahim Chowdhury', occupation: 'Banker', city: 'Chattogram', phone: '+880 1727-400533', email: 'fahim.chowdhury@example.com', reach: ['whatsapp', 'email'], finish: 'peach', texture: 'metal' },
	{ id: 'c17', face: 3, name: 'Golam Mostafa', occupation: 'Civil Engineer', city: 'Cumilla', phone: '+880 1828-408452', reach: ['call', 'whatsapp'], finish: 'sun', texture: 'metal' },
	{ id: 'c18', face: 7, name: 'Habiba Sultana', occupation: 'Nurse', city: 'Barishal', phone: '+880 1929-416371', email: 'habiba.sultana@example.com', reach: ['call', 'email'], finish: 'umber', texture: 'metal' },
	{ id: 'c19', face: 11, name: 'Hasan Mahmud', occupation: 'Journalist', city: 'Dhaka', email: 'hasan.mahmud@example.com', linkedin: 'hasan-mahmud', reach: ['email', 'linkedin'], finish: 'matte', texture: 'bamboo' },
	{ id: 'c20', face: 0, name: 'Imran Kabir', occupation: 'Chef', city: "Cox's Bazar", phone: '+880 1531-432209', reach: ['call'], finish: 'ember', texture: 'bamboo' },
	{ id: 'c21', face: 4, name: 'Ishrat Jahan', occupation: 'Lecturer', city: 'Sylhet', email: 'ishrat.jahan@example.com', reach: ['email'], finish: 'peach', texture: 'bamboo' },
	{ id: 'c22', face: 8, name: 'Jannatul Ferdous', occupation: 'UX Researcher', city: 'Dhaka', phone: '+880 1433-448047', reach: ['whatsapp'], finish: 'sun', texture: 'bamboo' },
	{ id: 'c23', face: 12, name: 'Kamrul Islam', occupation: 'Restaurant Owner', city: 'Dhaka', email: 'kamrul.islam@example.com', linkedin: 'kamrul-islam', reach: ['linkedin', 'email'], finish: 'umber', texture: 'bamboo' },
	{ id: 'c24', face: 1, name: 'Khadija Begum', occupation: 'Tailor', city: 'Narayanganj', phone: '+880 1835-463885', email: 'khadija.begum@example.com', reach: ['whatsapp', 'email'], finish: 'matte', texture: 'pvc' },
	{ id: 'c25', face: 5, name: 'Liton Saha', occupation: 'Courier Manager', city: 'Bogura', phone: '+880 1936-471804', reach: ['call', 'whatsapp'], finish: 'ember', texture: 'pvc' },
	{ id: 'c26', face: 9, name: 'Mahfuz Alam', occupation: 'Real Estate Agent', city: 'Dhaka', phone: '+880 1637-479723', email: 'mahfuz.alam@example.com', reach: ['call', 'email'], finish: 'peach', texture: 'pvc' },
	{ id: 'c27', face: 13, name: 'Moumita Roy', occupation: 'Dentist', city: 'Rangpur', email: 'moumita.roy@example.com', linkedin: 'moumita-roy', reach: ['email', 'linkedin'], finish: 'sun', texture: 'pvc' },
	{ id: 'c28', face: 2, name: 'Nafis Ahmed', occupation: 'Data Analyst', city: 'Dhaka', phone: '+880 1339-495561', reach: ['call'], finish: 'umber', texture: 'pvc' },
	{ id: 'c29', face: 6, name: 'Omar Faruk', occupation: 'Driver', city: 'Dhaka', email: 'omar.faruk@example.com', reach: ['email'], finish: 'matte', texture: 'metal' },
	{ id: 'c30', face: 10, name: 'Priya Das', occupation: 'Event Planner', city: 'Chattogram', phone: '+880 1741-511399', reach: ['whatsapp'], finish: 'ember', texture: 'metal' },
	{ id: 'c31', face: 14, name: 'Rumana Afroz', occupation: 'Fashion Designer', city: 'Dhaka', email: 'rumana.afroz@example.com', linkedin: 'rumana-afroz', reach: ['linkedin', 'email'], finish: 'peach', texture: 'metal' },
	{ id: 'c32', face: 3, name: 'Rafsan Jani', occupation: 'Student', city: 'Dhaka', phone: '+880 1943-527237', email: 'rafsan.jani@example.com', reach: ['whatsapp', 'email'], finish: 'sun', texture: 'metal' },
	{ id: 'c33', face: 7, name: 'Sadia Islam', occupation: 'Doctor', city: 'Dhaka', phone: '+880 1644-535156', reach: ['call', 'whatsapp'], finish: 'umber', texture: 'metal' },
	{ id: 'c34', face: 11, name: 'Shuvo Roy', occupation: 'Musician', city: 'Sylhet', phone: '+880 1545-543075', email: 'shuvo.roy@example.com', reach: ['call', 'email'], finish: 'matte', texture: 'bamboo' },
	{ id: 'c35', face: 0, name: 'Tania Akter', occupation: 'Beautician', city: 'Mymensingh', email: 'tania.akter@example.com', linkedin: 'tania-akter', reach: ['email', 'linkedin'], finish: 'ember', texture: 'bamboo' },
	{ id: 'c36', face: 4, name: 'Wasim Akram', occupation: 'Cricket Coach', city: 'Khulna', phone: '+880 1447-558913', reach: ['call'], finish: 'peach', texture: 'bamboo' },
	{ id: 'c37', face: 8, name: 'Zarin Tasnim', occupation: 'Content Creator', city: 'Dhaka', email: 'zarin.tasnim@example.com', reach: ['email'], finish: 'sun', texture: 'bamboo' },
	{ id: 'c38', face: 12, name: 'Nadia Rahman', occupation: 'Interior Designer', city: 'Dhaka', phone: '+880 1849-574751', reach: ['whatsapp'], finish: 'umber', texture: 'bamboo' },
];

// What each person's profile adds to their contact details: area, a bio and a few links ([kind, handle
// or address]). Saved contacts and the nearby people a bump can meet; profileOf (bump.svelte.ts) reads it.
export type Details = { area: string; bio: string; links: [LinkKind, string][] };
export const details: Record<string, Details> = {
	c1: { area: 'Gulshan', bio: 'Product lead at a Dhaka fintech. I write about building for first-time smartphone users. Always up for a coffee chat about product.', links: [['x', 'tahmidr'], ['blog', 'tahmid.blog']] },
	c2: { area: 'Zindabazar', bio: 'Family physician. Evening chamber Saturday to Thursday, 5 to 9 pm. Call the chamber line for a serial.', links: [['booking', 'sylhetcare.example.com/dr-farzana'], ['facebook', 'dr.farzana.akter']] },
	c3: { area: 'Motijheel', bio: 'Leading B2B sales for packaging across Dhaka and Chattogram. Ask me about bulk orders and samples.', links: [['website', 'arifpack.example.com']] },
	c4: { area: 'Sonadanga', bio: 'Founder of a cold-chain startup moving fish and vegetables from Khulna to Dhaka fresh. Hiring drivers and ops leads.', links: [['website', 'coldline.example.com'], ['facebook', 'coldline.bd'], ['linkedin', 'sabbir-ahmed']] },
	c5: { area: 'Khulshi', bio: 'Architect working on climate-smart homes for coastal Bangladesh. Site visits on weekends.', links: [['portfolio', 'nusratjahan.design'], ['behance', 'nusratjahan'], ['instagram', 'nusrat.builds']] },
	c6: { area: 'Dhanmondi', bio: 'Brand and packaging designer for local food brands. Taking two new clients a month.', links: [['dribbble', 'ayesha-s'], ['behance', 'ayeshasiddiqua'], ['instagram', 'ayesha.draws']] },
	c7: { area: 'Uposhohor', bio: 'Full-stack engineer working remote for a Berlin team. I mentor junior developers on weekends.', links: [['github', 'rakib-hasan'], ['website', 'rakib.dev']] },
	c8: { area: 'Kakrail', bio: 'Advocate, Supreme Court of Bangladesh. Corporate and family law. Consultations by appointment only.', links: [['booking', 'mehnazlaw.example.com/consult'], ['linkedin', 'mehnaz-chowdhury']] },
	c9: { area: 'Shaheb Bazar', bio: 'Teaching English to classes 6 to 10. Free spoken English club every Friday afternoon.', links: [['youtube', 'anikateaches'], ['facebook', 'anika.tabassum.rj']] },
	c10: { area: 'Mirpur', bio: 'Wedding and product photographer. Bookings for the winter season are open now.', links: [['instagram', 'badhon.clicks'], ['portfolio', 'badhonsarkar.photo'], ['facebook', 'badhonphotography']] },
	c11: { area: 'Boyra', bio: 'Hospital pharmacist. I answer medicine questions in plain Bangla on my page.', links: [['facebook', 'bushra.pharma']] },
	c12: { area: 'Amberkhana', bio: 'Chartered accountant for small businesses: VAT, tax returns and bookkeeping.', links: [['website', 'chandanaccounts.example.com']] },
	c13: { area: 'Banani', bio: 'HR manager at a garments group. Always looking for merchandisers and QA staff.', links: [['linkedin', 'dilruba-yasmin']] },
	c14: { area: 'Tongi', bio: 'House wiring, IPS and solar setup. Same-day service in Gazipur and Uttara.', links: [['facebook', 'dipu.electric']] },
	c15: { area: 'Tejgaon', bio: 'Growth and performance marketing for consumer apps. Speaker at local startup events.', links: [['x', 'emonkhan'], ['medium', 'emonkhan']] },
	c16: { area: 'Agrabad', bio: 'Relationship manager, SME banking. Helping traders in Chattogram with working capital.', links: [['linkedin', 'fahim-chowdhury']] },
	c17: { area: 'Kandirpar', bio: 'Civil engineer on roads and bridges. Structural checks for homes on request.', links: [['linkedin', 'golam-mostafa']] },
	c18: { area: 'Band Road', bio: 'Senior staff nurse. Home care visits for elderly patients in Barishal.', links: [['facebook', 'habiba.homecare']] },
	c19: { area: 'Karwan Bazar', bio: 'Reporter covering business and the economy. Tips welcome; sources are always protected.', links: [['x', 'hasanmahmud'], ['telegram', 'hasanreports']] },
	c20: { area: 'Kolatoli', bio: 'Head chef at a seafood restaurant on Kolatoli beach. Catering for weddings and events too.', links: [['instagram', 'chef.imran'], ['facebook', 'chefimrankabir']] },
	c21: { area: 'Kumarpara', bio: "Lecturer in economics. Research on rural microfinance and women's work.", links: [['website', 'ishratjahan.example.com']] },
	c22: { area: 'Mohakhali', bio: 'UX researcher. I run usability tests with real users in every division of Bangladesh.', links: [['linkedin', 'jannatul-ferdous'], ['medium', 'jannatul']] },
	c23: { area: 'Dhanmondi 27', bio: 'Owner of a kacchi house in Dhanmondi. Party orders from 20 people.', links: [['facebook', 'kamrulkacchi'], ['instagram', 'kamrulkacchi']] },
	c24: { area: 'Chashara', bio: 'Custom salwar kameez and blouses. Orders take 5 to 7 days.', links: [['facebook', 'khadija.tailors']] },
	c25: { area: 'Satmatha', bio: 'Running a courier hub in Bogura. Same-day delivery inside the city.', links: [['facebook', 'bogurahub']] },
	c26: { area: 'Bashundhara', bio: 'Flats and plots in Bashundhara and Purbachal. Verified listings only.', links: [['website', 'mahfuzhomes.example.com'], ['facebook', 'mahfuzhomes']] },
	c27: { area: 'Jahaj Company More', bio: "Dental surgeon. Root canals, braces and children's dentistry.", links: [['booking', 'rangpurdental.example.com/book']] },
	c28: { area: 'Mirpur DOHS', bio: 'Data analyst at a telco. SQL, Python and dashboards people actually read.', links: [['github', 'nafis-ahmed'], ['linkedin', 'nafis-ahmed']] },
	c29: { area: 'Uttara', bio: "Private car driver with 10 years' experience. Airport pickups and outstation trips.", links: [] },
	c30: { area: 'GEC', bio: 'Weddings, holud and corporate events in Chattogram.', links: [['instagram', 'priya.events'], ['facebook', 'priyadasevents']] },
	c31: { area: 'Banani', bio: 'Handloom and jamdani with a modern cut. A new collection every Eid.', links: [['instagram', 'rumana.afroz'], ['shop', 'rumanaafroz.example.com']] },
	c32: { area: 'Nilkhet', bio: 'CSE student at Dhaka University. Looking for a backend development internship.', links: [['github', 'rafsanjani'], ['linkedin', 'rafsan-jani']] },
	c33: { area: 'Shyamoli', bio: 'Paediatrician. Evening chamber in Shyamoli, Saturday to Wednesday.', links: [['booking', 'shyamolikids.example.com/book']] },
	c34: { area: 'Zindabazar', bio: 'Singer and guitarist. The band is available for weddings and concerts.', links: [['youtube', 'shuvoroymusic'], ['spotify', 'open.spotify.com/artist/shuvoroy'], ['facebook', 'shuvoroymusic']] },
	c35: { area: 'Ganginarpar', bio: 'Bridal makeup and skin care. Home service in Mymensingh.', links: [['instagram', 'tania.glam'], ['facebook', 'taniaglam']] },
	c36: { area: 'Khalishpur', bio: 'Cricket coach for under-14 and under-17 players. Morning nets every day.', links: [['facebook', 'wasim.cricketacademy'], ['youtube', 'wasimcoaching']] },
	c37: { area: 'Gulshan', bio: 'Food and travel videos from every district. Brand collabs by email.', links: [['youtube', 'zarintasnim'], ['tiktok', 'zarintasnim'], ['instagram', 'zarin.tasnim']] },
	c38: { area: 'Baridhara', bio: 'Interiors for homes and small offices. Free first visit inside Dhaka.', links: [['instagram', 'nadia.interiors'], ['pinterest', 'nadiainteriors']] },
	n1: { area: '', bio: 'Hiring engineers and designers for fast-growing teams in Dhaka. Happy to look at your CV.', links: [['facebook', 'shahana.parvin']] },
	n2: { area: '', bio: 'Designing fintech apps people actually enjoy. Portfolio reviews on Fridays.', links: [['behance', 'sumaiyaakhter'], ['dribbble', 'sumaiya']] },
	n3: { area: '', bio: 'Branch manager helping small businesses in Rajshahi get their first loan.', links: [['facebook', 'rezaul.karim.rj']] },
	n4: { area: '', bio: 'Matching sales and operations talent with companies across Chattogram.', links: [['linkedin', 'tanvir-hossain'], ['telegram', 'tanvirhr']] },
	n5: { area: '', bio: 'Backend engineer. Go, Postgres and too much tea. Open source on weekends.', links: [['github', 'farhan-siddique'], ['website', 'farhan.dev']] },
	n6: { area: '', bio: 'Leading a school of 1,200 students in Barishal. Always looking for guest speakers.', links: [['facebook', 'nasrin.sultana.bsl']] },
	n7: { area: '', bio: 'Consultant cardiologist. Appointments through the clinic line only.', links: [['booking', 'sylhetheart.example.com/book']] },
	n8: { area: '', bio: 'Weddings, launches and conferences across Dhaka. Tell me the date.', links: [['instagram', 'tasnim.events'], ['facebook', 'tasnimevents']] },
	n1b: { area: 'Dhanmondi', bio: 'Free CV and interview mentoring for fresh graduates. One evening a week, booked on WhatsApp.', links: [['booking', 'cal.com/shahana/mentoring']] },
	n2b: { area: 'Mirpur', bio: 'Picture book illustration and hand-drawn maps. Commissions open from January.', links: [['instagram', 'sumaiya.draws'], ['behance', 'sumaiyadraws']] },
	n2c: { area: 'Mirpur', bio: 'Family, friends and cats.', links: [['facebook', 'sumaiya.personal']] },
	n4b: { area: 'Agrabad', bio: 'Coaching an under-12 football team on Fridays.', links: [] },
	n8b: { area: 'Uttara', bio: 'Full wedding planning: venue, decor, photo and catering in one package.', links: [['facebook', 'tasnimweddings'], ['website', 'tasnimweddings.example.com']] },
	c9b: { area: 'Upashahar', bio: 'Maths and physics tuition for SSC and HSC. Small batches, home or online.', links: [['facebook', 'anika.tuition']] },
	c3b: { area: 'Dhanmondi', bio: 'Riding around Dhaka before the traffic wakes up.', links: [['instagram', 'arif.rides']] },
};

// tel: links need digits only (plus the leading +); WhatsApp takes digits only, no +
export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`;
export const waHref = (phone: string) => `https://wa.me/${phone.replace(/\D/g, '')}`;

export const channelHref = (c: Contact, ch: Channel) =>
	({
		call: c.phone && telHref(c.phone),
		whatsapp: c.phone && waHref(c.phone),
		email: c.email && `mailto:${c.email}`,
		linkedin: c.linkedin && `https://www.linkedin.com/in/${c.linkedin}`
	})[ch] || null;

// What a row shows: the contact's channels that have a link, two at most
export const actionsOf = (c: Contact) => c.reach.filter((ch) => channelHref(c, ch)).slice(0, 2);

// Index letters in rail order; # holds names that do not start with A-Z
export const LETTERS = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ', '#'];

// Search (name, job, city, number, email) ignores case, spaces, dashes and +, so "01712" finds "+880 1712-345678"
export const norm = (s: string) => s.toLowerCase().replace(/[\s\-+]/g, '');

export const matches = (c: Contact, query: string) => {
	const q = norm(query);
	return !q || [c.name, c.occupation, c.city, c.phone ?? '', c.email ?? ''].some((f) => norm(f).includes(q));
};

export const letterOf = (name: string) => {
	const ch = name.trim().charAt(0).toUpperCase();
	return ch >= 'A' && ch <= 'Z' ? ch : '#';
};

// Contacts grouped by letter, in rail order, each group A to Z by name
export const group = (list: Contact[]): [string, Contact[]][] => {
	const by = new Map<string, Contact[]>();
	for (const c of [...list].sort((a, b) => a.name.localeCompare(b.name))) {
		const l = letterOf(c.name);
		by.set(l, [...(by.get(l) ?? []), c]);
	}
	return LETTERS.filter((l) => by.has(l)).map((l) => [l, by.get(l)!]);
};
