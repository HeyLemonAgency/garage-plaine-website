import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/garage/sections";
import { garage, onlineBooking } from "@/lib/garage";
import { pageHead } from "@/lib/seo";

// The facts on this page come from how the site and the Lemon platform work (forms, hosting,
// subprocessors listed in lemon-plateforme docs/ARCHITECTURE.md). Change them only with the
// setup: a new form, a new service that receives visitors' data, another host.
const forms = [
  "contact",
  ...(onlineBooking ? ["demande de rendez-vous"] : []),
  "offre pour une Suzuki",
  "reprise de véhicule",
].join(", ");

export const Route = createFileRoute("/confidentialite")({
  head: () =>
    pageHead({
      path: "/confidentialite",
      title: "Confidentialité et protection des données",
      crumb: "Confidentialité",
      description:
        "Qui traite vos données sur le site du Garage Carrosserie de la Plaine, ce que deviennent vos demandes, avec qui elles sont partagées et vos droits.",
    }),
  component: Confidentialite,
});

function Confidentialite() {
  const mail = (
    <a className="text-link" href={"mailto:" + garage.email}>
      {garage.email}
    </a>
  );
  return (
    <>
      <PageIntro
        label="Confidentialité"
        title="Vos données, en clair."
        description="Qui traite vos données sur ce site, ce que deviennent vos demandes, avec qui elles sont partagées et quels sont vos droits."
      />
      <section className="section">
        <div className="container detail-layout">
          <div className="legal-text">
            <h2>Qui est responsable&nbsp;?</h2>
            <p>
              Le {garage.name}, {garage.address}, {garage.locality}, est responsable des données
              traitées par ce site. Pour toute question&nbsp;: {mail} ou le {garage.phone}.
            </p>

            <h2>Quand vous visitez le site</h2>
            <p>
              Ce site n’utilise ni cookie publicitaire, ni outil de mesure d’audience, ni pixel de
              réseau social. Il garde seulement, dans votre navigateur, les véhicules que vous
              ajoutez à votre sélection, pour les retrouver à votre prochaine visite&nbsp;: ils ne
              nous sont pas envoyés.
            </p>
            <p>
              Le site est hébergé par Netlify, Inc. (États-Unis). Comme tout hébergeur, Netlify
              enregistre des journaux techniques (adresse IP, page demandée, navigateur, heure) pour
              faire fonctionner le site et le protéger des abus.
            </p>

            <h2>Quand vous nous écrivez</h2>
            <p>
              Les formulaires du site ({forms}) envoient votre nom, vos coordonnées, votre message
              et, pour une reprise, la description de votre véhicule. Ces informations servent à
              répondre à votre demande, par le service concerné (vente, atelier ou carrosserie).
            </p>
            <p>
              Votre demande arrive dans la console du garage, sur la plateforme de Lemon, le
              prestataire qui gère ce site et cette console. Elle y est enregistrée en Suisse, à
              Zurich, et le garage en reçoit une copie par e-mail. Ce site n’en garde aucune copie.
            </p>
            <p>
              Au formulaire de reprise, vous pouvez joindre jusqu’à 5 photos ou documents (PDF) de
              votre véhicule. Les photos sont réduites sur votre appareil avant l’envoi, ce qui leur
              retire leur position GPS et les informations de l’appareil photo. Elles partent avec
              votre demande, de la même manière.
            </p>
            <p>
              Si vous nous écrivez par WhatsApp ou par e-mail, votre message suit le chemin de ces
              services, avec leurs propres règles de confidentialité.
            </p>

            <h2>Avec qui vos données sont partagées</h2>
            <ul>
              <li>
                <strong>Lemon</strong> (Suisse)&nbsp;: la plateforme qui reçoit les demandes des
                formulaires et la console du garage.
              </li>
              <li>
                <strong>Supabase</strong>&nbsp;: l’enregistrement des demandes et des fichiers
                joints, en Suisse (Zurich).
              </li>
              <li>
                <strong>Cloudflare, Inc.</strong> (États-Unis)&nbsp;: le serveur de la plateforme,
                par lequel les demandes transitent.
              </li>
              <li>
                <strong>Resend, Inc.</strong> (États-Unis)&nbsp;: l’envoi de l’e-mail qui prévient
                le garage d’une nouvelle demande, avec son contenu et ses fichiers joints.
              </li>
              <li>
                <strong>Netlify, Inc.</strong> (États-Unis)&nbsp;: l’hébergement de ce site.
              </li>
            </ul>
            <p>
              Les transferts vers les États-Unis sont encadrés par les garanties prévues par la loi
              suisse (certification Swiss-US Data Privacy Framework ou clauses contractuelles
              types). Nous ne communiquons pas vos données à d’autres tiers, sauf obligation légale.
            </p>

            <h2>Contenus externes</h2>
            <p>
              La page des véhicules intègre le stock Autolina&nbsp;: en la consultant, votre
              navigateur communique avec Autolina. Les pages d’accueil et Suzuki affichent nos
              dernières annonces Autolina&nbsp;: elles sont lues par notre serveur, et seules les
              photos des véhicules sont chargées depuis Autolina par votre navigateur. Les pages
              Contact et Station-service affichent une carte Google Maps&nbsp;: en la consultant,
              votre navigateur communique avec Google. Les liens vers Suzuki, Google Maps, Facebook
              et Instagram ouvrent leurs sites, avec leurs propres règles de confidentialité.
            </p>

            <h2>Vos droits</h2>
            <p>Vous pouvez à tout moment, gratuitement&nbsp;:</p>
            <ul>
              <li>demander quelles données nous avons sur vous (droit d’accès)&nbsp;;</li>
              <li>les faire corriger ou effacer&nbsp;;</li>
              <li>vous opposer à leur traitement ou retirer votre accord&nbsp;;</li>
              <li>en recevoir une copie dans un format courant.</li>
            </ul>
            <p>
              Il suffit d’écrire à {mail}. Nous répondons dans les 30&nbsp;jours. Si vous estimez
              que vos droits ne sont pas respectés, vous pouvez vous adresser au Préposé fédéral à
              la protection des données et à la transparence (PFPDT),{" "}
              <a
                className="text-link"
                href="https://www.edoeb.admin.ch"
                target="_blank"
                rel="noreferrer"
              >
                edoeb.admin.ch
              </a>
              .
            </p>

            <h2>Sécurité</h2>
            <p>
              Le site est servi uniquement en HTTPS, avec des règles de sécurité strictes (le
              navigateur n’exécute que ce qui vient du site). Vos demandes voyagent chiffrées
              jusqu’à la plateforme.
            </p>

            <h2>Modifications</h2>
            <p>
              Nous adaptons cette page quand le site ou la loi change. La version en ligne est celle
              qui fait foi. Dernière mise à jour&nbsp;: décembre 2026.
            </p>
          </div>
          <div>
            <h2>Nous contacter</h2>
            <p>
              {garage.name} <br />
              {garage.address} <br />
              {garage.locality}
            </p>
            <p>
              <a className="section-link" href={garage.phoneHref}>
                {garage.phone}
              </a>
            </p>
            <a className="section-link" href={"mailto:" + garage.email}>
              {garage.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
