import { business } from '../data/business';
import { siteServices } from '../data/navigation';

/** JSON-LD-builders. Elke pagina verzamelt de schema's die het nodig heeft
 * in een array; BaseLayout rendert die als één <script type="application/ld+json">,
 * als @graph zodra een pagina meer dan één schema meegeeft.
 *
 * ORGANIZATION_ID is de stabiele @id waarmee elke pagina naar dezelfde
 * organisatie-entiteit verwijst (auteur, publisher, provider), zodat
 * Donkers Advies overal als één entiteit gelezen wordt in plaats van als
 * losse, niet-gekoppelde nodes. */
export const ORGANIZATION_ID = business.url + '/#organisatie';

export function organizationSchema() {
	return {
		'@context': 'https://schema.org',
		'@type': ['ProfessionalService', 'Organization'],
		'@id': ORGANIZATION_ID,
		name: business.name,
		url: business.url,
		email: business.email,
		telephone: business.phoneIntl,
		identifier: business.kvk,
		logo: `${business.url}/brand_assets/favicon-192x192.png`,
		founder: {
			'@type': 'Person',
			name: business.ownerName,
			jobTitle: business.ownerJobTitle,
			url: `${business.url}/over-ons/`,
		},
		description:
			'Ruimtelijk adviesbureau gespecialiseerd in de Omgevingswet. Donkers Advies begeleidt particulieren en ondernemers bij principeverzoeken, omgevingsvergunningen (OPA en BOPA) en wijzigingen van het omgevingsplan.',
		serviceType: 'Ruimtelijke ordening advies',
		address: {
			'@type': 'PostalAddress',
			addressCountry: 'NL',
			addressLocality: business.addressLocality,
			addressRegion: business.addressRegion,
		},
		areaServed: business.areaServed,
		hasOfferCatalog: {
			'@type': 'OfferCatalog',
			name: 'Diensten ruimtelijke ordening',
			itemListElement: siteServices.map((s) => ({
				'@type': 'Offer',
				itemOffered: {
					'@type': 'Service',
					name: s.label,
					url: business.url + s.href,
				},
			})),
		},
	};
}

export function websiteSchema() {
	return {
		'@context': 'https://schema.org',
		'@type': 'WebSite',
		'@id': business.url + '/#website',
		url: business.url,
		name: business.name,
		description: 'Ruimtelijk adviesbureau gespecialiseerd in de Omgevingswet',
		publisher: { '@id': ORGANIZATION_ID },
	};
}

export type BreadcrumbItem = { name: string; path: string };

export function breadcrumbSchema(items: BreadcrumbItem[]) {
	return {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: items.map((item, i) => ({
			'@type': 'ListItem',
			position: i + 1,
			name: item.name,
			item: business.url + item.path,
		})),
	};
}

export type FaqItem = { question: string; answer: string };

export function faqSchema(items: FaqItem[]) {
	return {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: items.map((item) => ({
			'@type': 'Question',
			name: item.question,
			acceptedAnswer: { '@type': 'Answer', text: item.answer },
		})),
	};
}

export function serviceSchema(params: { name: string; description: string; path: string; alternateName?: string }) {
	return {
		'@context': 'https://schema.org',
		'@type': 'Service',
		name: params.name,
		...(params.alternateName ? { alternateName: params.alternateName } : {}),
		description: params.description,
		url: business.url + params.path,
		provider: {
			'@type': 'Organization',
			'@id': ORGANIZATION_ID,
			name: business.name,
			url: business.url,
			email: business.email,
			identifier: business.kvk,
		},
		serviceType: 'Ruimtelijke ordening advies',
		areaServed: business.areaServed.map((name) => ({ '@type': 'AdministrativeArea', name })),
	};
}

export function blogSchema(posts: { headline: string; path: string; datePublished: string; dateModified: string }[] = []) {
	return {
		'@context': 'https://schema.org',
		'@type': 'Blog',
		name: `${business.name} Blog`,
		description:
			'Praktische kennis over BOPA, principeverzoeken, omgevingsvergunningen (OPA) en wijzigingen van het omgevingsplan.',
		url: business.url + '/blog/',
		inLanguage: 'nl-NL',
		publisher: {
			'@type': 'Organization',
			'@id': ORGANIZATION_ID,
			name: business.name,
			url: business.url,
			email: business.email,
			identifier: business.kvk,
		},
		...(posts.length
			? {
					blogPost: posts.map((p) => ({
						'@type': 'BlogPosting',
						headline: p.headline,
						url: business.url + p.path,
						datePublished: p.datePublished,
						dateModified: p.dateModified,
					})),
				}
			: {}),
	};
}

export function blogPostingSchema(params: {
	headline: string;
	description: string;
	image: string;
	datePublished: string;
	dateModified: string;
	wordCount: number;
	timeRequired: string;
	path: string;
}) {
	return {
		'@context': 'https://schema.org',
		'@type': 'BlogPosting',
		headline: params.headline,
		description: params.description,
		image: params.image,
		datePublished: params.datePublished,
		dateModified: params.dateModified,
		inLanguage: 'nl-NL',
		wordCount: params.wordCount,
		timeRequired: params.timeRequired,
		mainEntityOfPage: { '@type': 'WebPage', '@id': business.url + params.path },
		author: {
			'@type': 'Person',
			name: business.ownerName,
			jobTitle: business.ownerJobTitle,
			url: `${business.url}/over-ons/`,
			worksFor: { '@id': ORGANIZATION_ID },
		},
		publisher: {
			'@type': 'Organization',
			'@id': ORGANIZATION_ID,
			name: business.name,
			url: business.url,
			logo: { '@type': 'ImageObject', url: business.url + '/brand_assets/favicon-192x192.png' },
		},
	};
}
