/**
 * Werkgebied: provincies met hun overzichtspagina en de gemeentepagina's die
 * de lokale werkwijze uitwerken. Bron voor het blok "Werkgebied" op de
 * homepage en de dienstpagina's (components/Werkgebied.astro).
 *
 * Een nieuwe gemeentepagina hier toevoegen, en ook in de lijst "Elke gemeente
 * werkt anders" op de overzichtspagina van de provincie.
 */
export interface WerkgebiedGemeente {
	name: string;
	path: string;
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
			{ name: 'Bernheze', path: '/blog/bopa-principeverzoek-bernheze/' },
			{ name: 'Deurne', path: '/blog/bopa-principeverzoek-deurne/' },
			{ name: 'Land van Cuijk', path: '/blog/bopa-principeverzoek-land-van-cuijk/' },
			{ name: 'Maashorst', path: '/blog/bopa-principeverzoek-maashorst/' },
			{ name: 'Oss', path: '/blog/bopa-principeverzoek-oss/' },
		],
	},
	{
		name: 'Gelderland',
		hub: { label: 'BOPA en principeverzoek in Gelderland', path: '/blog/bopa-principeverzoek-gelderland/' },
		gemeenten: [
			{ name: 'Berg en Dal', path: '/blog/bopa-vooroverleg-berg-en-dal/' },
			{ name: 'Beuningen', path: '/blog/bopa-principeverzoek-beuningen/' },
			{ name: 'Druten', path: '/blog/bopa-principeverzoek-druten/' },
			{ name: 'Heumen', path: '/blog/bopa-vooroverleg-heumen/' },
			{ name: 'Lingewaard', path: '/blog/bopa-vooroverleg-lingewaard/' },
			{ name: 'Nijmegen', path: '/blog/woning-splitsen-verkameren-nijmegen/' },
			{ name: 'Overbetuwe', path: '/blog/bopa-conceptverzoek-overbetuwe/' },
			{ name: 'Wijchen', path: '/blog/bopa-principeverzoek-wijchen/' },
		],
	},
	{
		name: 'Limburg',
		gemeenten: [
			{ name: 'Gennep', path: '/blog/bopa-principeverzoek-gennep/' },
			{ name: 'Mook en Middelaar', path: '/blog/bopa-principeverzoek-mook-en-middelaar/' },
		],
	},
];
