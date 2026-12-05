/**
 * Eén bron voor de menu's van de site: het hoofdmenu (SiteNav), het uitklapmenu
 * "Diensten" en de twee footerkolommen (SiteFooter). siteServices voedt ook de
 * OfferCatalog in organizationSchema (lib/schema.ts).
 */
type NavLink = { label: string; href: string; /** Opent het dienstenpaneel in plaats van te linken. */ dropdown?: boolean };

/** Hoofdmenu (SiteNav). De contactknop staat los, omdat
 * een pagina met een eigen contactsectie naar #contact op dezelfde pagina linkt. */
export const siteNav: NavLink[] = [
	{ label: 'Diensten', href: '/#diensten', dropdown: true },
	{ label: 'Werkwijze', href: '/#werkwijze' },
	{ label: 'Over ons', href: '/over-ons/' },
	{ label: 'Blog', href: '/blog/' },
	{ label: 'Vragen', href: '/#faq' },
];

/** De vijf dienstpagina's in het uitklapmenu onder "Diensten" (en in het mobiele menu). */
export const siteServices: NavLink[] = [
	{ label: 'Principeverzoek', href: '/principeverzoek/' },
	{ label: 'Omgevingsplanactiviteit (OPA)', href: '/omgevingsplanactiviteit/' },
	{ label: 'Buitenplanse omgevingsplanactiviteit (BOPA)', href: '/buitenplanse-omgevingsplanactiviteit/' },
	{ label: 'Omgevingsplan wijzigen', href: '/wijziging-omgevingsplan/' },
	{ label: 'Ruimtelijke onderbouwing', href: '/ruimtelijke-onderbouwing/' },
];

/** Footer: eerste kolom (navigatie). */
export const siteFooterNav: NavLink[] = [
	{ label: 'Diensten', href: '/#diensten' },
	{ label: 'Werkwijze', href: '/#werkwijze' },
	{ label: 'Over ons', href: '/over-ons/' },
	{ label: 'Werkgebied', href: '/#werkgebied' },
	{ label: 'Veelgestelde vragen', href: '/#faq' },
	{ label: 'Contact', href: '/#contact' },
];

/** Footer: tweede kolom, na e-mail en telefoon. */
export const siteFooterMore: NavLink[] = [
	{ label: 'Blog', href: '/blog/' },
	{ label: 'Privacyverklaring', href: '/privacy/' },
	{ label: 'Cookieverklaring', href: '/cookies/' },
];
