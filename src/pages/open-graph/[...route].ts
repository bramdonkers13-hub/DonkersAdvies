import { OGImageRoute } from 'astro-og-canvas';

const pages = {
	default: {
		title: 'Donkers Advies',
		description: 'Ruimtelijk adviesbureau gespecialiseerd in de Omgevingswet.',
	},
	home: {
		title: 'Adviesbureau ruimtelijke ordening',
		description:
			'Past uw plan niet in het omgevingsplan? Ik begeleid uw principeverzoek, OPA, BOPA of bestemmingsplanwijziging, met ervaring uit de gemeentelijke praktijk.',
	},
	principeverzoek: {
		title: 'Principeverzoek opstellen en indienen',
		description:
			'Eerst weten of de gemeente meewerkt, voordat u investeert? Ik stel uw principeverzoek op en dien het in. Ik beoordeelde ze zelf in de gemeentelijke praktijk.',
	},
	omgevingsplanactiviteit: {
		title: 'OPA-vergunning aanvragen met begeleiding',
		description:
			'Past uw plan binnen het omgevingsplan, maar is een vergunning nodig? Ik stel uw OPA-aanvraag compleet op en begeleid de procedure. Beslistermijn: 8 weken.',
	},
	'buitenplanse-omgevingsplanactiviteit': {
		title: 'BOPA aanvragen met begeleiding',
		description:
			'Wijkt uw plan af van het omgevingsplan? Ik stel de ruimtelijke onderbouwing op en begeleid uw BOPA tot het besluit. Ik ken de beoordeling van binnenuit.',
	},
	'wijziging-omgevingsplan': {
		title: 'Bestemmingsplan of omgevingsplan laten wijzigen',
		description:
			'Moeten de regels van het bestemmingsplan, nu omgevingsplan, voor uw plan veranderen? Ik verzorg onderbouwing, planregels en overleg tot de vaststelling.',
	},
	'ruimtelijke-onderbouwing': {
		title: 'Ruimtelijke onderbouwing laten opstellen',
		description:
			'Vraagt de gemeente om een ruimtelijke onderbouwing? Ik stel hem op, regel de onderzoeken en weet hoe de gemeente hem leest: ik heb ze zelf beoordeeld.',
	},
};

export const { getStaticPaths, GET } = await OGImageRoute({
	param: 'route',
	pages,
	getImageOptions: (_path, page: (typeof pages)[keyof typeof pages]) => ({
		title: page.title,
		description: page.description,
		logo: {
			path: './src/assets/images/site/logo-wit.png',
			size: [140],
		},
		bgGradient: [
			[10, 36, 24],
			[22, 58, 40],
		],
		border: { color: [69, 117, 84], width: 8, side: 'block-end' },
		padding: 80,
		font: {
			title: { color: [255, 255, 255], size: 60, lineHeight: 1.3, families: ['Sora'] },
			description: { color: [154, 180, 158], size: 32, lineHeight: 1.5, families: ['Manrope'] },
		},
		fonts: ['./src/assets/fonts/Sora-Variable.ttf', './src/assets/fonts/Manrope-Variable.ttf'],
	}),
});
