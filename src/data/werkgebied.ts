/**
 * Werkgebied: provincies met hun overzichtspagina en de gemeentepagina's die
 * de lokale werkwijze uitwerken. Bron voor de footerkolom Werkgebied, de links
 * naar de provinciepagina's in ContactSection en de regel "Gemeenten in de
 * buurt" onder elke gemeentepagina (blog/[slug].astro).
 *
 * Een nieuwe gemeentepagina hier toevoegen, en ook in de lijst "Elke gemeente
 * werkt anders" op de overzichtspagina van de provincie.
 */
export interface WerkgebiedGemeente {
	name: string;
	path: string;
	/** Namen van gemeenten in de buurt met een eigen pagina, getoond onder de gemeentepagina. */
	buren: string[];
	/** Kop van die regel als de gemeenten geen directe buren zijn. */
	burenLabel?: string;
}

export interface WerkgebiedProvincie {
	name: string;
	hub?: { label: string; path: string };
	gemeenten: WerkgebiedGemeente[];
}

export const werkgebied: WerkgebiedProvincie[] = [
	{
		name: 'Noord-Brabant',
		hub: { label: 'BOPA en principeverzoek in Noord-Brabant', path: '/blog/bopa-principeverzoek-noord-brabant/' },
		gemeenten: [
			{ name: 'Bernheze', path: '/blog/bopa-principeverzoek-bernheze/', buren: ['Oss', 'Maashorst'] },
			{ name: 'Deurne', path: '/blog/bopa-principeverzoek-deurne/', buren: ['Maashorst', 'Land van Cuijk', 'Bernheze'], burenLabel: 'Ook in Noord-Brabant' },
			{ name: 'Land van Cuijk', path: '/blog/bopa-principeverzoek-land-van-cuijk/', buren: ['Gennep', 'Mook en Middelaar', 'Maashorst', 'Oss'] },
			{ name: 'Maashorst', path: '/blog/bopa-principeverzoek-maashorst/', buren: ['Oss', 'Bernheze', 'Land van Cuijk'] },
			{ name: 'Oss', path: '/blog/bopa-principeverzoek-oss/', buren: ['Bernheze', 'Maashorst', 'Land van Cuijk', 'Wijchen'] },
		],
	},
	{
		name: 'Gelderland',
		hub: { label: 'BOPA en principeverzoek in Gelderland', path: '/blog/bopa-principeverzoek-gelderland/' },
		gemeenten: [
			{ name: 'Berg en Dal', path: '/blog/bopa-vooroverleg-berg-en-dal/', buren: ['Nijmegen', 'Heumen', 'Mook en Middelaar'] },
			{ name: 'Beuningen', path: '/blog/bopa-principeverzoek-beuningen/', buren: ['Nijmegen', 'Wijchen', 'Druten', 'Overbetuwe'] },
			{ name: 'Druten', path: '/blog/bopa-principeverzoek-druten/', buren: ['Beuningen', 'Wijchen'] },
			{ name: 'Heumen', path: '/blog/bopa-vooroverleg-heumen/', buren: ['Nijmegen', 'Berg en Dal', 'Wijchen', 'Mook en Middelaar'] },
			{ name: 'Lingewaard', path: '/blog/bopa-vooroverleg-lingewaard/', buren: ['Nijmegen', 'Overbetuwe'] },
			{ name: 'Nijmegen', path: '/blog/woning-splitsen-verkameren-nijmegen/', buren: ['Berg en Dal', 'Heumen', 'Wijchen', 'Beuningen', 'Lingewaard', 'Overbetuwe'] },
			{ name: 'Overbetuwe', path: '/blog/bopa-conceptverzoek-overbetuwe/', buren: ['Nijmegen', 'Lingewaard', 'Beuningen'] },
			{ name: 'Wijchen', path: '/blog/bopa-principeverzoek-wijchen/', buren: ['Nijmegen', 'Beuningen', 'Druten', 'Heumen'] },
		],
	},
	{
		name: 'Limburg',
		gemeenten: [
			{ name: 'Gennep', path: '/blog/bopa-principeverzoek-gennep/', buren: ['Mook en Middelaar', 'Land van Cuijk'] },
			{ name: 'Mook en Middelaar', path: '/blog/bopa-principeverzoek-mook-en-middelaar/', buren: ['Heumen', 'Berg en Dal', 'Gennep', 'Land van Cuijk'] },
		],
	},
];

const alleGemeenten = werkgebied.flatMap((p) => p.gemeenten);

/** Gemeentepagina bij een blogpad, met de buren als links; undefined voor andere posts. */
export function gemeenteBijPad(path: string) {
	const gemeente = alleGemeenten.find((g) => g.path === path);
	if (!gemeente) return undefined;
	const buren = gemeente.buren.map((naam) => {
		const buur = alleGemeenten.find((g) => g.name === naam);
		if (!buur) throw new Error(`werkgebied: onbekende buurgemeente "${naam}" bij ${gemeente.name}`);
		return buur;
	});
	return { ...gemeente, buren };
}

/** Footerkolom: de provincies met een overzichtspagina en een selectie gemeenten. */
export const footerWerkgebied = [
	...werkgebied.filter((p) => p.hub).map((p) => ({ label: p.name, href: p.hub!.path })),
	...['Nijmegen', 'Oss', 'Wijchen', 'Land van Cuijk', 'Gennep'].map((naam) => {
		const g = alleGemeenten.find((x) => x.name === naam)!;
		return { label: `Gemeente ${g.name}`, href: g.path };
	}),
];

/** Pad van de overzichtspagina per provincie (Limburg heeft er nog geen). */
export const provinciePagina = Object.fromEntries(werkgebied.filter((p) => p.hub).map((p) => [p.name, p.hub!.path]));
