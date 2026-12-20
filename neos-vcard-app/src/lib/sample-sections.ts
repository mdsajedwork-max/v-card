// Sample background sections for other people (saved contacts and the nearby people a bump can meet),
// so their public profiles show what profile sections look like. Every section is Public. profileOf
// (bump.svelte.ts) reads it by person id.
// ponytail: mock data, replace with the profile API when there is a backend.
import type { Sections } from '#lib/profile-sections.js';

export const sampleSections: Record<string, Sections> = {
	n1: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'n1-exp0',
					title: 'Talent Partner',
					org: 'Grameenphone',
					place: 'Dhaka',
					start: '2021-05',
					end: '',
					text: 'Hiring engineers, designers and product managers. 140 hires last year.',
				},
				{
					id: 'n1-exp1',
					title: 'Recruiter',
					org: 'BJIT Group',
					place: 'Dhaka',
					start: '2017-08',
					end: '2021-04',
					text: 'Tech hiring for Japanese clients.',
				},
			],
		},
		education: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'n1-edu0',
					title: 'MBA in Human Resource Management',
					org: 'Institute of Business Administration, DU',
					place: 'CGPA 3.7',
					start: '2014-01',
					end: '2016-06',
					text: '',
				},
				{
					id: 'n1-edu1',
					title: 'BBA',
					org: 'University of Dhaka',
					place: 'CGPA 3.5',
					start: '2009-07',
					end: '2013-12',
					text: '',
				},
			],
		},
		skills: {
			vis: 'public',
			entries: [],
			items: [
				'Technical recruiting',
				'Employer branding',
				'Interviewing',
				'LinkedIn Recruiter',
				'Salary benchmarking',
			],
		},
		certifications: {
			vis: 'public',
			entries: [],
			items: ['SHRM Certified Professional', 'LinkedIn Certified Recruiter'],
		},
		volunteer: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'n1-vol0',
					title: 'CV reviewer',
					org: 'BYLC Career Day',
					place: 'Dhaka',
					start: '2019-03',
					end: '',
					text: 'Reviews 50 graduate CVs every spring.',
				},
			],
		},
		references: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'n1-ref0',
					title: 'Kazi Monirul Islam',
					org: 'Head of People, Grameenphone',
					place: 'monirul@example.com',
					start: '',
					end: '',
					text: '',
				},
			],
		},
	},
	n2: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'n2-exp0',
					title: 'Product Designer',
					org: 'bKash',
					place: 'Dhaka',
					start: '2022-02',
					end: '',
					text: 'Designs merchant and payment flows used by 7 million people a month.',
				},
				{
					id: 'n2-exp1',
					title: 'UI Designer',
					org: 'Shohoz',
					place: 'Dhaka',
					start: '2019-09',
					end: '2022-01',
					text: 'Rides and ticketing apps.',
				},
			],
		},
		education: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'n2-edu0',
					title: 'BFA in Graphic Design',
					org: 'Faculty of Fine Arts, University of Dhaka',
					place: 'First class',
					start: '2014-01',
					end: '2018-12',
					text: '',
				},
			],
		},
		projects: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'n2-pro0',
					title: 'bKash merchant app redesign',
					org: 'Lead designer',
					place: 'behance.net/sumaiyaakhter/merchant',
					start: '2024-01',
					end: '2024-08',
					text: 'Simplified the payment flow for first-time sellers; support calls fell by a fifth.',
				},
				{
					id: 'n2-pro1',
					title: 'Bangla UI type scale',
					org: 'Personal project',
					place: 'sumaiya.design/type',
					start: '2023-05',
					end: '2023-07',
					text: 'An open type scale for Anek Bangla and Geist in product UI.',
				},
			],
		},
		skills: {
			vis: 'public',
			entries: [],
			items: [
				'Figma',
				'User research',
				'Design systems',
				'Prototyping',
				'Bangla typography',
			],
		},
		awards: {
			vis: 'public',
			entries: [],
			items: ['Best fintech design, BASIS ICT Awards 2024'],
		},
	},
	n3: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'n3-exp0',
					title: 'Branch Manager',
					org: 'BRAC Bank',
					place: 'Rajshahi',
					start: '2020-01',
					end: '',
					text: 'SME lending for traders in Shaheb Bazar and Uposhohor.',
				},
				{
					id: 'n3-exp1',
					title: 'Credit Officer',
					org: 'Dutch-Bangla Bank',
					place: 'Bogura',
					start: '2014-03',
					end: '2019-12',
					text: '',
				},
			],
		},
		education: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'n3-edu0',
					title: 'MBA in Finance',
					org: 'University of Rajshahi',
					place: 'CGPA 3.6',
					start: '2011-01',
					end: '2013-06',
					text: '',
				},
			],
		},
		skills: {
			vis: 'public',
			entries: [],
			items: [
				'SME lending',
				'Credit analysis',
				'Branch operations',
				'Customer service',
			],
		},
		certifications: {
			vis: 'public',
			entries: [],
			items: [
				'Diploma in Banking (DAIBB)',
				'Anti-money laundering, Bangladesh Bank',
			],
		},
	},
	n4: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'n4-exp0',
					title: 'Recruiter',
					org: 'Jobs Bridge Consulting',
					place: 'Chattogram',
					start: '2020-06',
					end: '',
					text: 'Sales and operations hiring for FMCG and shipping companies.',
				},
			],
		},
		education: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'n4-edu0',
					title: 'BBA in Marketing',
					org: 'University of Chittagong',
					place: 'CGPA 3.3',
					start: '2014-01',
					end: '2018-12',
					text: '',
				},
			],
		},
		skills: {
			vis: 'public',
			entries: [],
			items: [
				'Sales hiring',
				'Bulk recruitment',
				'Bangla and English interviews',
				'Excel',
			],
		},
		volunteer: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'n4-vol0',
					title: 'Football coach',
					org: 'Agrabad Kids FC',
					place: 'Chattogram',
					start: '2021-01',
					end: '',
					text: 'Under-12 team, Friday mornings.',
				},
			],
		},
	},
	n5: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'n5-exp0',
					title: 'Backend Engineer',
					org: 'Pathao',
					place: 'Remote',
					start: '2021-09',
					end: '',
					text: 'Payments and wallet services in Go.',
				},
				{
					id: 'n5-exp1',
					title: 'Software Engineer',
					org: 'Kite Games',
					place: 'Sylhet',
					start: '2018-07',
					end: '2021-08',
					text: '',
				},
			],
		},
		education: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'n5-edu0',
					title: 'BSc in Software Engineering',
					org: 'Shahjalal University of Science and Technology',
					place: 'CGPA 3.5',
					start: '2014-01',
					end: '2018-06',
					text: '',
				},
			],
		},
		projects: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'n5-pro0',
					title: 'bangla-slug',
					org: 'Maintainer',
					place: 'github.com/farhans/bangla-slug',
					start: '2022-01',
					end: '',
					text: 'A Go library that turns Bangla text into URL slugs. 900 stars.',
				},
			],
		},
		skills: {
			vis: 'public',
			entries: [],
			items: [
				'Go',
				'PostgreSQL',
				'Redis',
				'Kubernetes',
				'gRPC',
				'System design',
			],
		},
		publications: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'n5-pub0',
					title: 'Moving a wallet to Postgres without downtime',
					org: 'Pathao Engineering blog',
					place: 'blog.pathao.com/wallet-postgres',
					start: '2023-10',
					end: '',
					text: '',
				},
			],
		},
	},
	n6: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'n6-exp0',
					title: 'Principal',
					org: 'Barishal Model School',
					place: 'Barishal',
					start: '2016-01',
					end: '',
					text: '1,200 students, 60 teachers. Pass rate up from 82% to 96%.',
				},
				{
					id: 'n6-exp1',
					title: 'Assistant Head Teacher',
					org: 'Udayan School',
					place: 'Barishal',
					start: '2008-01',
					end: '2015-12',
					text: '',
				},
			],
		},
		education: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'n6-edu0',
					title: 'MEd',
					org: 'Institute of Education and Research, DU',
					place: 'First class',
					start: '2005-01',
					end: '2006-12',
					text: '',
				},
				{
					id: 'n6-edu1',
					title: 'MA in English',
					org: 'University of Barishal',
					place: 'First class',
					start: '2002-01',
					end: '2004-12',
					text: '',
				},
			],
		},
		awards: {
			vis: 'public',
			entries: [],
			items: [
				'Best Principal, Barishal Division 2022',
				'National Education Week honour 2019',
			],
		},
		volunteer: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'n6-vol0',
					title: 'Reading club founder',
					org: 'Shishu Pathagar',
					place: 'Barishal',
					start: '2012-01',
					end: '',
					text: 'Free Saturday library for 80 children.',
				},
			],
		},
	},
	n7: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'n7-exp0',
					title: 'Consultant Cardiologist',
					org: 'Mount Adora Hospital',
					place: 'Sylhet',
					start: '2017-01',
					end: '',
					text: 'Interventional cardiology and heart failure clinic.',
				},
				{
					id: 'n7-exp1',
					title: 'Registrar, Cardiology',
					org: 'National Heart Foundation',
					place: 'Dhaka',
					start: '2011-01',
					end: '2016-12',
					text: '',
				},
			],
		},
		education: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'n7-edu0',
					title: 'MD (Cardiology)',
					org: 'Bangabandhu Sheikh Mujib Medical University',
					place: '',
					start: '2006-07',
					end: '2010-12',
					text: '',
				},
				{
					id: 'n7-edu1',
					title: 'MBBS',
					org: 'Sylhet MAG Osmani Medical College',
					place: '',
					start: '1998-01',
					end: '2003-12',
					text: '',
				},
			],
		},
		certifications: {
			vis: 'public',
			entries: [],
			items: [
				'FACC, American College of Cardiology',
				'BMDC registration A-41522',
			],
		},
		publications: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'n7-pub0',
					title: 'Heart failure outcomes in north-east Bangladesh',
					org: 'Bangladesh Heart Journal',
					place: '',
					start: '2021-04',
					end: '',
					text: 'A two-year study of 640 patients.',
				},
			],
		},
	},
	n8: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'n8-exp0',
					title: 'Event Manager',
					org: 'Glitz Events',
					place: 'Dhaka',
					start: '2019-03',
					end: '',
					text: 'Weddings, product launches and conferences up to 2,000 guests.',
				},
			],
		},
		projects: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'n8-pro0',
					title: 'Dhaka Startup Summit 2024',
					org: 'Event lead',
					place: '',
					start: '2024-02',
					end: '2024-02',
					text: 'Two days, 1,500 people, 40 speakers.',
				},
				{
					id: 'n8-pro1',
					title: 'Realme 11 launch',
					org: 'Production manager',
					place: '',
					start: '2023-06',
					end: '2023-06',
					text: '',
				},
			],
		},
		skills: {
			vis: 'public',
			entries: [],
			items: [
				'Vendor management',
				'Budgeting',
				'Stage production',
				'Guest management',
			],
		},
		awards: {
			vis: 'public',
			entries: [],
			items: ['Event of the year, Bangladesh Event Awards 2024'],
		},
	},
	c1: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c1-exp0',
					title: 'Product Lead',
					org: 'Nagad',
					place: 'Dhaka',
					start: '2022-01',
					end: '',
					text: 'Leads savings and micro-insurance products for first-time smartphone users.',
				},
				{
					id: 'c1-exp1',
					title: 'Product Manager',
					org: 'Chaldal',
					place: 'Dhaka',
					start: '2018-04',
					end: '2021-12',
					text: 'Grocery checkout and delivery slots.',
				},
			],
		},
		education: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c1-edu0',
					title: 'BSc in Computer Science',
					org: 'BRAC University',
					place: 'CGPA 3.8',
					start: '2012-01',
					end: '2016-04',
					text: '',
				},
			],
		},
		skills: {
			vis: 'public',
			entries: [],
			items: [
				'Product strategy',
				'User research',
				'SQL',
				'Experimentation',
				'Roadmapping',
			],
		},
		publications: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c1-pub0',
					title: 'Designing for the first smartphone',
					org: 'tahmid.blog',
					place: 'tahmid.blog/first-smartphone',
					start: '2024-02',
					end: '',
					text: 'Twelve lessons from building for new internet users.',
				},
			],
		},
	},
	c2: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c2-exp0',
					title: 'Family Physician',
					org: 'Sylhet Care Clinic',
					place: 'Sylhet',
					start: '2016-01',
					end: '',
					text: 'Evening chamber, general practice and diabetes care.',
				},
			],
		},
		education: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c2-edu0',
					title: 'FCPS (Medicine)',
					org: 'Bangladesh College of Physicians and Surgeons',
					place: '',
					start: '2014-01',
					end: '2016-12',
					text: '',
				},
				{
					id: 'c2-edu1',
					title: 'MBBS',
					org: 'Sylhet MAG Osmani Medical College',
					place: '',
					start: '2008-01',
					end: '2013-12',
					text: '',
				},
			],
		},
		certifications: {
			vis: 'public',
			entries: [],
			items: [
				'BMDC registration A-71234',
				'Certificate in Diabetology, BIRDEM',
			],
		},
	},
	c3: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c3-exp0',
					title: 'Sales Manager',
					org: 'Akij Packaging',
					place: 'Dhaka',
					start: '2019-01',
					end: '',
					text: 'B2B sales for corrugated and flexible packaging; 120 active accounts.',
				},
			],
		},
		skills: {
			vis: 'public',
			entries: [],
			items: ['B2B sales', 'Key accounts', 'Negotiation', 'Tendering'],
		},
		awards: {
			vis: 'public',
			entries: [],
			items: ['Top regional sales, Akij Group 2023'],
		},
	},
	c4: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c4-exp0',
					title: 'Founder',
					org: 'ColdLine',
					place: 'Khulna',
					start: '2022-06',
					end: '',
					text: 'Cold-chain trucks moving fish and vegetables to Dhaka in under 10 hours.',
				},
				{
					id: 'c4-exp1',
					title: 'Operations Lead',
					org: 'Truck Lagbe',
					place: 'Dhaka',
					start: '2018-02',
					end: '2022-05',
					text: '',
				},
			],
		},
		education: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c4-edu0',
					title: 'BSc in Mechanical Engineering',
					org: 'Khulna University of Engineering and Technology',
					place: 'CGPA 3.4',
					start: '2012-01',
					end: '2016-12',
					text: '',
				},
			],
		},
		awards: {
			vis: 'public',
			entries: [],
			items: ['Top 10, Bangladesh Startup Cup 2023'],
		},
		references: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c4-ref0',
					title: 'Anis Rahman',
					org: 'CEO, Truck Lagbe',
					place: 'anis@example.com',
					start: '',
					end: '',
					text: '',
				},
			],
		},
	},
	c5: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c5-exp0',
					title: 'Principal Architect',
					org: 'Studio Mati',
					place: 'Chattogram',
					start: '2020-01',
					end: '',
					text: 'Climate-smart homes for coastal districts.',
				},
			],
		},
		education: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c5-edu0',
					title: 'BArch',
					org: 'Chittagong University of Engineering and Technology',
					place: '',
					start: '2010-01',
					end: '2015-06',
					text: '',
				},
			],
		},
		projects: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c5-pro0',
					title: 'Cyclone-ready home, Kutubdia',
					org: 'Architect',
					place: 'nusratjahan.design/kutubdia',
					start: '2022-03',
					end: '2023-05',
					text: 'Raised bamboo and concrete house that withstood Cyclone Mocha.',
				},
			],
		},
		awards: {
			vis: 'public',
			entries: [],
			items: ['IAB Design Award, residential 2023'],
		},
	},
	c6: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c6-exp0',
					title: 'Brand Designer',
					org: 'Freelance',
					place: 'Dhaka',
					start: '2020-01',
					end: '',
					text: 'Packaging and identity for local food brands.',
				},
			],
		},
		projects: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c6-pro0',
					title: 'Ruchi chanachur packaging',
					org: 'Designer',
					place: 'behance.net/ayeshasiddiqua/ruchi',
					start: '2023-08',
					end: '2023-11',
					text: '',
				},
				{
					id: 'c6-pro1',
					title: 'Pran mango juice limited edition',
					org: 'Designer',
					place: '',
					start: '2022-04',
					end: '2022-06',
					text: '',
				},
			],
		},
		skills: {
			vis: 'public',
			entries: [],
			items: ['Packaging', 'Brand identity', 'Illustrator', 'Bangla lettering'],
		},
	},
	c7: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c7-exp0',
					title: 'Full-stack Engineer',
					org: 'Lieferkette GmbH',
					place: 'Remote, Berlin',
					start: '2022-03',
					end: '',
					text: 'Builds the dispatch dashboard used by 200 warehouses.',
				},
				{
					id: 'c7-exp1',
					title: 'Software Engineer',
					org: 'Brain Station 23',
					place: 'Dhaka',
					start: '2019-07',
					end: '2022-02',
					text: '',
				},
			],
		},
		education: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c7-edu0',
					title: 'BSc in Computer Science and Engineering',
					org: 'Rajshahi University of Engineering and Technology',
					place: 'CGPA 3.4',
					start: '2015-01',
					end: '2019-03',
					text: '',
				},
			],
		},
		skills: {
			vis: 'public',
			entries: [],
			items: ['TypeScript', 'Svelte', 'Node.js', 'PostgreSQL', 'Mentoring'],
		},
		volunteer: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c7-vol0',
					title: 'Mentor',
					org: 'Rajshahi Dev Community',
					place: 'Rajshahi',
					start: '2020-01',
					end: '',
					text: 'Weekend sessions for junior developers.',
				},
			],
		},
	},
	c8: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c8-exp0',
					title: 'Advocate',
					org: 'Supreme Court of Bangladesh',
					place: 'Dhaka',
					start: '2015-01',
					end: '',
					text: 'Corporate and family law.',
				},
				{
					id: 'c8-exp1',
					title: 'Associate',
					org: 'Hossain & Partners',
					place: 'Dhaka',
					start: '2011-01',
					end: '2014-12',
					text: '',
				},
			],
		},
		education: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c8-edu0',
					title: 'LLM',
					org: 'University of Dhaka',
					place: 'First class',
					start: '2009-01',
					end: '2010-12',
					text: '',
				},
				{
					id: 'c8-edu1',
					title: 'LLB (Hons)',
					org: 'University of Dhaka',
					place: 'First class',
					start: '2005-01',
					end: '2008-12',
					text: '',
				},
			],
		},
		publications: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c8-pub0',
					title: 'A plain guide to company registration in Bangladesh',
					org: 'The Daily Star Law Desk',
					place: '',
					start: '2023-03',
					end: '',
					text: '',
				},
			],
		},
	},
	c15: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c15-exp0',
					title: 'Marketing Lead',
					org: 'Shikho',
					place: 'Dhaka',
					start: '2021-08',
					end: '',
					text: 'Performance marketing; cut cost per install by 40%.',
				},
			],
		},
		skills: {
			vis: 'public',
			entries: [],
			items: [
				'Performance marketing',
				'Meta ads',
				'Google ads',
				'Attribution',
				'Copywriting',
			],
		},
		certifications: {
			vis: 'public',
			entries: [],
			items: [
				'Google Ads Search Certification',
				'Meta Certified Media Buying Professional',
			],
		},
	},
	c19: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c19-exp0',
					title: 'Business Reporter',
					org: 'Prothom Alo',
					place: 'Dhaka',
					start: '2018-01',
					end: '',
					text: 'Covers banking, trade and the economy.',
				},
			],
		},
		education: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c19-edu0',
					title: 'MSS in Mass Communication and Journalism',
					org: 'University of Dhaka',
					place: '',
					start: '2014-01',
					end: '2016-12',
					text: '',
				},
			],
		},
		awards: {
			vis: 'public',
			entries: [],
			items: ['Best economic reporting, Bangladesh Press Institute 2022'],
		},
	},
	c22: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c22-exp0',
					title: 'UX Researcher',
					org: 'Brac IT',
					place: 'Dhaka',
					start: '2021-01',
					end: '',
					text: 'Usability testing in all eight divisions.',
				},
			],
		},
		skills: {
			vis: 'public',
			entries: [],
			items: ['Usability testing', 'Interviews', 'Survey design', 'Synthesis'],
		},
	},
	c28: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c28-exp0',
					title: 'Data Analyst',
					org: 'Robi Axiata',
					place: 'Dhaka',
					start: '2022-01',
					end: '',
					text: 'Churn and recharge dashboards for the marketing team.',
				},
			],
		},
		skills: {
			vis: 'public',
			entries: [],
			items: ['SQL', 'Python', 'Power BI', 'Statistics'],
		},
		certifications: {
			vis: 'public',
			entries: [],
			items: ['Google Data Analytics'],
		},
	},
	c32: {
		education: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c32-edu0',
					title: 'BSc in Computer Science and Engineering',
					org: 'University of Dhaka',
					place: 'CGPA 3.6 so far',
					start: '2022-01',
					end: '',
					text: 'Third year.',
				},
			],
		},
		projects: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c32-pro0',
					title: 'Hall meal manager',
					org: 'Developer',
					place: 'github.com/rafsanjani/hall-meals',
					start: '2024-02',
					end: '2024-05',
					text: 'A web app for hall dining that 400 students use.',
				},
			],
		},
		skills: {
			vis: 'public',
			entries: [],
			items: ['Java', 'Spring Boot', 'MySQL', 'Git'],
		},
		references: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c32-ref0',
					title: 'Dr. Md. Shabbir Ahmed',
					org: 'Professor, CSE, University of Dhaka',
					place: 'shabbir@example.com',
					start: '',
					end: '',
					text: '',
				},
			],
		},
	},
	c9: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c9-exp0',
					title: 'English Teacher',
					org: 'Rajshahi Collegiate School',
					place: 'Rajshahi',
					start: '2015-01',
					end: '',
					text: 'Classes 6 to 10. Runs the Friday spoken English club.',
				},
			],
		},
		education: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c9-edu0',
					title: 'MA in English',
					org: 'University of Rajshahi',
					place: 'First class',
					start: '2011-01',
					end: '2013-12',
					text: '',
				},
				{
					id: 'c9-edu1',
					title: 'BEd',
					org: 'Teachers Training College, Rajshahi',
					place: '',
					start: '2014-01',
					end: '2014-12',
					text: '',
				},
			],
		},
		certifications: {
			vis: 'public',
			entries: [],
			items: ['British Council Teaching Knowledge Test', 'CELTA (in progress)'],
		},
	},
	c10: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c10-exp0',
					title: 'Photographer',
					org: 'Badhon Clicks',
					place: 'Dhaka',
					start: '2017-01',
					end: '',
					text: 'Weddings in winter, product shoots all year.',
				},
			],
		},
		projects: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c10-pro0',
					title: 'Aarong winter lookbook',
					org: 'Photographer',
					place: 'badhonclicks.example.com/aarong',
					start: '2023-10',
					end: '2023-11',
					text: '',
				},
				{
					id: 'c10-pro1',
					title: '300 weddings in 7 years',
					org: 'Personal milestone',
					place: '',
					start: '2017-01',
					end: '',
					text: '',
				},
			],
		},
		skills: {
			vis: 'public',
			entries: [],
			items: [
				'Wedding photography',
				'Product photography',
				'Lightroom',
				'Studio lighting',
				'Drone',
			],
		},
	},
	c11: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c11-exp0',
					title: 'Hospital Pharmacist',
					org: 'Khulna Medical College Hospital',
					place: 'Khulna',
					start: '2018-03',
					end: '',
					text: 'Dispensing, stock and patient counselling for 900 beds.',
				},
			],
		},
		education: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c11-edu0',
					title: 'BPharm (Hons)',
					org: 'Khulna University',
					place: 'CGPA 3.6',
					start: '2012-01',
					end: '2016-12',
					text: '',
				},
			],
		},
		certifications: {
			vis: 'public',
			entries: [],
			items: ['Registered Pharmacist, Pharmacy Council of Bangladesh'],
		},
	},
	c12: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c12-exp0',
					title: 'Chartered Accountant',
					org: 'Das & Associates',
					place: 'Sylhet',
					start: '2019-01',
					end: '',
					text: 'VAT, tax returns and bookkeeping for 60 small businesses.',
				},
				{
					id: 'c12-exp1',
					title: 'Audit Senior',
					org: 'A. Qasem & Co.',
					place: 'Dhaka',
					start: '2014-01',
					end: '2018-12',
					text: '',
				},
			],
		},
		certifications: {
			vis: 'public',
			entries: [],
			items: ['FCA, ICAB', 'Income tax practitioner licence'],
		},
		skills: {
			vis: 'public',
			entries: [],
			items: ['VAT', 'Income tax', 'Bookkeeping', 'Tally', 'Excel'],
		},
	},
	c13: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c13-exp0',
					title: 'HR Manager',
					org: 'DBL Group',
					place: 'Dhaka',
					start: '2017-05',
					end: '',
					text: 'Hiring for 12,000 workers across four factories.',
				},
				{
					id: 'c13-exp1',
					title: 'HR Executive',
					org: 'Square Fashions',
					place: 'Gazipur',
					start: '2012-01',
					end: '2017-04',
					text: '',
				},
			],
		},
		education: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c13-edu0',
					title: 'MBA in HRM',
					org: 'East West University',
					place: 'CGPA 3.5',
					start: '2010-01',
					end: '2011-12',
					text: '',
				},
			],
		},
		skills: {
			vis: 'public',
			entries: [],
			items: ['Bulk hiring', 'Labour law', 'Compliance', 'Payroll'],
		},
	},
	c14: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c14-exp0',
					title: 'Electrician',
					org: 'Dipu Electric',
					place: 'Gazipur',
					start: '2012-01',
					end: '',
					text: 'House wiring, IPS and rooftop solar. Same-day service.',
				},
			],
		},
		certifications: {
			vis: 'public',
			entries: [],
			items: [
				'Electrical licence (Grade B), Department of Electricity',
				'Solar installer training, IDCOL',
			],
		},
		skills: {
			vis: 'public',
			entries: [],
			items: ['House wiring', 'IPS setup', 'Solar panels', 'Fault finding'],
		},
	},
	c16: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c16-exp0',
					title: 'Relationship Manager, SME',
					org: 'City Bank',
					place: 'Chattogram',
					start: '2019-01',
					end: '',
					text: 'Working capital for 150 traders in Khatunganj and Agrabad.',
				},
			],
		},
		education: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c16-edu0',
					title: 'MBA in Finance',
					org: 'University of Chittagong',
					place: 'CGPA 3.4',
					start: '2015-01',
					end: '2016-12',
					text: '',
				},
			],
		},
		certifications: {
			vis: 'public',
			entries: [],
			items: ['Diploma in Banking (DAIBB)'],
		},
	},
	c17: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c17-exp0',
					title: 'Civil Engineer',
					org: 'Roads and Highways Department',
					place: 'Cumilla',
					start: '2014-01',
					end: '',
					text: 'Roads and bridges on the Dhaka-Chattogram corridor.',
				},
			],
		},
		education: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c17-edu0',
					title: 'BSc in Civil Engineering',
					org: 'Bangladesh University of Engineering and Technology',
					place: 'CGPA 3.5',
					start: '2008-01',
					end: '2012-12',
					text: '',
				},
			],
		},
		certifications: {
			vis: 'public',
			entries: [],
			items: ['Member, Institution of Engineers Bangladesh'],
		},
	},
	c18: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c18-exp0',
					title: 'Senior Staff Nurse',
					org: 'Sher-e-Bangla Medical College Hospital',
					place: 'Barishal',
					start: '2013-01',
					end: '',
					text: 'Medicine ward; home visits for elderly patients after hours.',
				},
			],
		},
		education: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c18-edu0',
					title: 'BSc in Nursing',
					org: 'Barishal Nursing College',
					place: '',
					start: '2008-01',
					end: '2012-12',
					text: '',
				},
			],
		},
		volunteer: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c18-vol0',
					title: 'Health camp nurse',
					org: 'Red Crescent, Barishal',
					place: 'Barishal',
					start: '2016-01',
					end: '',
					text: 'Flood-season health camps.',
				},
			],
		},
	},
	c20: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c20-exp0',
					title: 'Head Chef',
					org: 'Poushee Restaurant',
					place: "Cox's Bazar",
					start: '2018-01',
					end: '',
					text: 'Seafood menu for 300 covers a night; catering for weddings.',
				},
				{
					id: 'c20-exp1',
					title: 'Sous Chef',
					org: 'Hotel Sea Crown',
					place: "Cox's Bazar",
					start: '2013-01',
					end: '2017-12',
					text: '',
				},
			],
		},
		awards: {
			vis: 'public',
			entries: [],
			items: ["Best seafood kitchen, Cox's Bazar Food Fest 2023"],
		},
		skills: {
			vis: 'public',
			entries: [],
			items: [
				'Seafood',
				'Bangladeshi cuisine',
				'Menu costing',
				'Kitchen hygiene',
			],
		},
	},
	c21: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c21-exp0',
					title: 'Lecturer, Sociology',
					org: 'Shahjalal University of Science and Technology',
					place: 'Sylhet',
					start: '2020-01',
					end: '',
					text: 'Teaches research methods and urban sociology.',
				},
			],
		},
		education: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c21-edu0',
					title: 'MSS in Sociology',
					org: 'University of Dhaka',
					place: 'First class',
					start: '2016-01',
					end: '2017-12',
					text: '',
				},
			],
		},
		publications: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c21-pub0',
					title: 'Tea garden workers and the cash economy',
					org: 'Journal of Bangladesh Studies',
					place: '',
					start: '2022-06',
					end: '',
					text: '',
				},
			],
		},
	},
	c23: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c23-exp0',
					title: 'Owner',
					org: 'Kacchi Ghor',
					place: 'Dhaka',
					start: '2016-01',
					end: '',
					text: 'Kacchi biryani and party orders from 20 people.',
				},
			],
		},
		awards: {
			vis: 'public',
			entries: [],
			items: ['Top-rated kacchi, Foodpanda Dhaka 2023'],
		},
	},
	c24: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c24-exp0',
					title: 'Tailor',
					org: 'Khadija Fashion House',
					place: 'Narayanganj',
					start: '2010-01',
					end: '',
					text: 'Salwar kameez and blouses; 3 staff tailors.',
				},
			],
		},
		skills: {
			vis: 'public',
			entries: [],
			items: ['Salwar kameez', 'Blouse cutting', 'Embroidery', 'Alterations'],
		},
	},
	c25: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c25-exp0',
					title: 'Courier Hub Manager',
					org: 'Steadfast Courier',
					place: 'Bogura',
					start: '2021-01',
					end: '',
					text: 'Same-day delivery inside Bogura city; 25 riders.',
				},
			],
		},
		skills: {
			vis: 'public',
			entries: [],
			items: ['Last-mile delivery', 'Rider scheduling', 'Cash on delivery'],
		},
	},
	c26: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c26-exp0',
					title: 'Real Estate Agent',
					org: 'Bashundhara Properties',
					place: 'Dhaka',
					start: '2016-01',
					end: '',
					text: 'Flats and plots in Bashundhara and Purbachal.',
				},
			],
		},
		certifications: { vis: 'public', entries: [], items: ['Member, REHAB'] },
	},
	c27: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c27-exp0',
					title: 'Dental Surgeon',
					org: 'Smile Dental Care',
					place: 'Rangpur',
					start: '2018-01',
					end: '',
					text: "Root canals, braces and children's dentistry.",
				},
			],
		},
		education: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c27-edu0',
					title: 'BDS',
					org: 'Rangpur Medical College (Dental Unit)',
					place: '',
					start: '2010-01',
					end: '2015-12',
					text: '',
				},
			],
		},
		certifications: {
			vis: 'public',
			entries: [],
			items: ['BMDC registration D-8841'],
		},
	},
	c29: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c29-exp0',
					title: 'Driver',
					org: 'Self-employed',
					place: 'Dhaka',
					start: '2014-01',
					end: '',
					text: 'Airport runs and day trips; 10 years without an accident.',
				},
			],
		},
		certifications: {
			vis: 'public',
			entries: [],
			items: ['Professional driving licence, BRTA'],
		},
		skills: {
			vis: 'public',
			entries: [],
			items: [
				'City and highway driving',
				'Airport pickups',
				'Basic car maintenance',
			],
		},
	},
	c30: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c30-exp0',
					title: 'Event Planner',
					org: 'Priya Events',
					place: 'Chattogram',
					start: '2018-01',
					end: '',
					text: 'Weddings, holud and corporate events.',
				},
			],
		},
		projects: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c30-pro0',
					title: 'Grand holud at Radisson Blu',
					org: 'Planner',
					place: '',
					start: '2024-01',
					end: '2024-01',
					text: '600 guests, two days.',
				},
			],
		},
	},
	c31: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c31-exp0',
					title: 'Fashion Designer',
					org: 'Rumana Afroz Label',
					place: 'Dhaka',
					start: '2017-01',
					end: '',
					text: 'Handloom and jamdani with a modern cut.',
				},
			],
		},
		education: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c31-edu0',
					title: 'BSc in Fashion Design',
					org: 'BGMEA University of Fashion and Technology',
					place: '',
					start: '2012-01',
					end: '2016-12',
					text: '',
				},
			],
		},
		awards: {
			vis: 'public',
			entries: [],
			items: ['Emerging designer, Dhaka Fashion Week 2022'],
		},
	},
	c33: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c33-exp0',
					title: 'Paediatrician',
					org: 'Dhaka Shishu Hospital',
					place: 'Dhaka',
					start: '2016-01',
					end: '',
					text: 'Evening chamber in Shyamoli.',
				},
			],
		},
		education: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c33-edu0',
					title: 'FCPS (Paediatrics)',
					org: 'Bangladesh College of Physicians and Surgeons',
					place: '',
					start: '2012-01',
					end: '2015-12',
					text: '',
				},
				{
					id: 'c33-edu1',
					title: 'MBBS',
					org: 'Dhaka Medical College',
					place: '',
					start: '2005-01',
					end: '2010-12',
					text: '',
				},
			],
		},
		certifications: {
			vis: 'public',
			entries: [],
			items: ['BMDC registration A-60213'],
		},
	},
	c34: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c34-exp0',
					title: 'Lead Singer and Guitarist',
					org: 'Surma Band',
					place: 'Sylhet',
					start: '2015-01',
					end: '',
					text: 'Weddings and concerts across Sylhet division.',
				},
			],
		},
		projects: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c34-pro0',
					title: 'Bhatir Desh (album)',
					org: 'Singer',
					place: '',
					start: '2022-04',
					end: '',
					text: '8 songs; folk songs with a rock band.',
				},
			],
		},
	},
	c35: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c35-exp0',
					title: 'Bridal Makeup Artist',
					org: "Tania's Glam",
					place: 'Mymensingh',
					start: '2017-01',
					end: '',
					text: 'Bridal makeup and skin care; home service.',
				},
			],
		},
		certifications: {
			vis: 'public',
			entries: [],
			items: ['Diploma in Cosmetology, Persona Training Centre'],
		},
	},
	c36: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c36-exp0',
					title: 'Cricket Coach',
					org: 'Khulna Cricket Academy',
					place: 'Khulna',
					start: '2015-01',
					end: '',
					text: 'Under-14 and under-17 players; morning nets.',
				},
			],
		},
		certifications: {
			vis: 'public',
			entries: [],
			items: ['BCB Level 2 coaching certificate'],
		},
		awards: {
			vis: 'public',
			entries: [],
			items: ['Two players in the Bangladesh U-19 squad'],
		},
	},
	c37: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c37-exp0',
					title: 'Content Creator',
					org: 'Zarin Eats',
					place: 'Dhaka',
					start: '2019-01',
					end: '',
					text: 'Food and travel videos from every district; 800K followers.',
				},
			],
		},
		projects: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c37-pro0',
					title: '64 districts, 64 dishes',
					org: 'Host and editor',
					place: 'youtube.com/@zarineats',
					start: '2023-01',
					end: '2024-06',
					text: '',
				},
			],
		},
	},
	c38: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c38-exp0',
					title: 'Interior Designer',
					org: 'Nadia Rahman Interiors',
					place: 'Dhaka',
					start: '2018-01',
					end: '',
					text: 'Homes and small offices; free first visit in Dhaka.',
				},
			],
		},
		education: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c38-edu0',
					title: 'BSc in Interior Architecture',
					org: 'Shanto-Mariam University of Creative Technology',
					place: '',
					start: '2012-01',
					end: '2016-12',
					text: '',
				},
			],
		},
		projects: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c38-pro0',
					title: 'Banani co-working floor',
					org: 'Designer',
					place: '',
					start: '2023-02',
					end: '2023-06',
					text: '4,000 sq ft for 60 desks.',
				},
			],
		},
	},
	n1b: {
		volunteer: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'n1b-vol0',
					title: 'Career mentor',
					org: 'Independent',
					place: 'Dhanmondi',
					start: '2020-01',
					end: '',
					text: 'Free CV and interview mentoring for fresh graduates.',
				},
			],
		},
		skills: {
			vis: 'public',
			entries: [],
			items: ['CV writing', 'Mock interviews', 'Career planning'],
		},
	},
	n2b: {
		projects: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'n2b-pro0',
					title: 'Moyna and the river (picture book)',
					org: 'Illustrator',
					place: '',
					start: '2023-05',
					end: '2023-12',
					text: 'Published by Prothoma.',
				},
			],
		},
		skills: {
			vis: 'public',
			entries: [],
			items: ['Watercolour', 'Procreate', 'Hand-drawn maps'],
		},
	},
	n4b: {
		volunteer: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'n4b-vol0',
					title: 'Head coach',
					org: 'Agrabad Kids FC',
					place: 'Chattogram',
					start: '2021-01',
					end: '',
					text: 'Under-12 team on Fridays.',
				},
			],
		},
	},
	n8b: {
		projects: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'n8b-pro0',
					title: 'Riverside wedding, Uttara',
					org: 'Planner',
					place: '',
					start: '2024-12',
					end: '2024-12',
					text: '400 guests, full planning.',
				},
			],
		},
		skills: {
			vis: 'public',
			entries: [],
			items: ['Venue booking', 'Decor', 'Catering', 'Day-of coordination'],
		},
	},
	c9b: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{
					id: 'c9b-exp0',
					title: 'Private Tutor',
					org: 'Self-employed',
					place: 'Rajshahi',
					start: '2016-01',
					end: '',
					text: 'Maths and physics for SSC and HSC; small batches.',
				},
			],
		},
		awards: {
			vis: 'public',
			entries: [],
			items: ['22 GPA-5 students in 2024'],
		},
	},
	c3b: {
		skills: {
			vis: 'public',
			entries: [],
			items: ['Road cycling', 'Bike repair'],
		},
	},
};
