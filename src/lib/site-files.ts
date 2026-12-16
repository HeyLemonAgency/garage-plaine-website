// Plain-text files for crawlers, generated from the shared facts: sitemap.xml, robots.txt
// and llms.txt (a short Markdown brief for AI assistants, see llmstxt.org).
import {
  bodyworkServices,
  faqs,
  garage,
  mechanicalServices,
  onlineBooking,
  salesServices,
  suzukiYears,
  team,
  wirRates,
} from "./garage";
import { SITE_URL, absoluteUrl, isTestHost } from "./site";

declare const __BUILD_DATE__: string | undefined;
const BUILD_DATE =
  typeof __BUILD_DATE__ === "string" ? __BUILD_DATE__ : new Date().toISOString().slice(0, 10);

/** Indexable pages, most important first. */
export const sitePages = [
  {
    path: "/",
    name: "Accueil",
    priority: 1,
    about: "Le garage, ses services et ses dernières annonces.",
  },
  {
    path: "/vehicules",
    name: "Véhicules en stock",
    priority: 0.9,
    about:
      "Le stock en direct : Suzuki neuves et occasions toutes marques, avec prix et kilométrage. Rachat de votre véhicule, leasing ou crédit à des taux préférentiels, recherche d’un véhicule hors de notre parc, livraison à domicile.",
  },
  {
    path: "/carrosserie",
    name: "Carrosserie",
    priority: 0.9,
    about:
      "Sinistres réglés avec l’assurance, 5 véhicules de remplacement, peinture, detailing, polissage, traitement céramique, vitres et pare-brise.",
  },
  {
    path: "/atelier",
    name: "Atelier mécanique",
    priority: 0.9,
    about:
      "Entretien et réparations toutes marques, spécialité Suzuki : diagnostic, pneus, climatisation, attelages.",
  },
  {
    path: "/suzuki",
    name: "Suzuki neuves",
    priority: 0.8,
    about: `Concessionnaire Suzuki depuis ${suzukiYears} ans : gamme, essais, financement, atelier.`,
  },
  {
    path: "/rendez-vous",
    name: "Rendez-vous",
    priority: 0.8,
    about: onlineBooking
      ? "Demande de rendez-vous en ligne pour l’atelier, la carrosserie ou un essai."
      : "Rendez-vous par téléphone : le bon numéro pour l’atelier, la carrosserie ou un essai.",
  },
  {
    path: "/contact",
    name: "Contact et horaires",
    priority: 0.8,
    about: "Adresse, téléphones, horaires, itinéraire et contacts par service.",
  },
  {
    path: "/entreprise",
    name: "Entreprise",
    priority: 0.6,
    about: "Le garage, son équipe et son rôle d’entreprise formatrice.",
  },
  {
    path: "/offre",
    name: "Demander une offre Suzuki",
    priority: 0.6,
    about: "Une offre pour une Suzuki neuve : modèle, préférences, financement et reprise.",
  },
  {
    path: "/reprise",
    name: "Nous achetons votre véhicule",
    priority: 0.6,
    about: "Vendre ou faire reprendre sa voiture au service vente.",
  },
  {
    path: "/station-service",
    name: "Station-service Jubin",
    priority: 0.5,
    about: "Station-service Jubin accessible 24h/24 et 7j/7, Jubin Card.",
  },
  { path: "/wir", name: "Partenariat WIR", priority: 0.4, about: "Conditions de paiement en WIR." },
  {
    path: "/mentions-legales",
    name: "Mentions légales",
    priority: 0.2,
    about:
      "L’entreprise qui publie le site (Garage de la Plaine Sàrl, IDE, siège), son hébergement et l’usage de son contenu.",
  },
  {
    path: "/confidentialite",
    name: "Confidentialité",
    priority: 0.2,
    about:
      "Qui traite vos données, ce que deviennent vos demandes, avec qui elles sont partagées et vos droits.",
  },
] as const;

export function sitemapXml(): string {
  const urls = sitePages
    .map(
      (p) =>
        `  <url>\n    <loc>${absoluteUrl(p.path)}</loc>\n    <lastmod>${BUILD_DATE}</lastmod>\n    <priority>${p.priority.toFixed(1)}</priority>\n  </url>`,
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

/**
 * robots.txt for the address it is asked on. The garage's own domain welcomes every robot and
 * gives the sitemap. A test address (*.netlify.app, see isTestHost) gives no sitemap and keeps
 * its images out of Google Images; its pages stay open to crawling on purpose, so that search
 * engines read their « X-Robots-Tag: noindex » and drop them (a page blocked here could stay
 * listed, its noindex unseen).
 */
export function robotsTxt(host?: string): string {
  if (isTestHost(host))
    return [
      `# ${garage.name}, ${garage.locality}: test version, not to be indexed.`,
      "# Every page answers X-Robots-Tag: noindex. The public site will be the garage's own domain.",
      "User-agent: *",
      "Allow: /",
      "",
      "User-agent: Googlebot-Image",
      "Disallow: /",
      "",
    ].join("\n");
  return [
    `# ${garage.name}, ${garage.locality}`,
    "# Search engines and AI assistants are welcome: the facts on this site are meant to be found and quoted.",
    "User-agent: *",
    "Allow: /",
    "",
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    "",
  ].join("\n");
}

export function llmsTxt(): string {
  const lines = [
    `# ${garage.name}`,
    "",
    `> ${garage.summary}`,
    "",
    "## En bref",
    "",
    `- Nom : ${garage.name} (aussi : ${garage.alternateNames.join(", ")})`,
    `- Adresse : ${garage.address}, ${garage.postalCode} ${garage.city}, canton de Vaud, Suisse`,
    `- Téléphone (réception) : ${garage.phone}`,
    `- Service vente : ${team.vente.name}, ${team.vente.mobile}, ${team.vente.email}`,
    `- Atelier mécanique : ${team.atelier.name} (${team.atelier.title}), ${team.atelier.email}`,
    `- Carrosserie : ${team.carrosserie.name}, ${team.carrosserie.email}`,
    `- Horaires : ${garage.hours.map(([d, t]) => `${d} ${t}`).join(" ; ")}`,
    "- Station-service Jubin : 24h/24, 7j/7",
    `- Marque représentée : Suzuki (concessionnaire depuis ${suzukiYears} ans)`,
    `- Paiement WIR : ${wirRates.map(([k, v]) => `${k} ${v}`).join(", ")}`,
    `- Stock de véhicules : publié en direct sur Autolina et visible sur ${absoluteUrl("/vehicules")}`,
    onlineBooking
      ? `- Rendez-vous : demande en ligne sur ${absoluteUrl("/rendez-vous")} (le garage confirme) ou au ${garage.phone}`
      : `- Rendez-vous : par téléphone, au ${garage.phone} pour l’atelier et la carrosserie, au ${team.vente.mobile} pour la vente et les essais`,
    "",
    "## Prestations",
    "",
    `- Vente : ${salesServices.join(" ; ")}`,
    `- Carrosserie : ${bodyworkServices.map((s) => s.text).join(" ; ")}`,
    `- Atelier mécanique : ${mechanicalServices.join(" ; ")}`,
    "",
    "## Pages",
    "",
    ...sitePages.map((p) => `- [${p.name}](${absoluteUrl(p.path)}) : ${p.about}`),
    "",
    "## Questions fréquentes",
    "",
    ...Object.values(faqs).flatMap((set) => set.flatMap((f) => [`### ${f.q}`, "", f.a, ""])),
  ];
  return lines.join("\n");
}

export const textResponse = (body: string, type: string) =>
  new Response(body, {
    headers: {
      "Content-Type": `${type}; charset=utf-8`,
      "Cache-Control": "public, max-age=3600",
    },
  });
