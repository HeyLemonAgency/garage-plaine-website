import { Link, createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/garage/sections";
import { garage } from "@/lib/garage";
import { pageHead } from "@/lib/seo";

// The company comes from the commercial register (Zefix, 15.12.2026), confirmed by JR as the
// publisher of the site. Change it only with them.
export const Route = createFileRoute("/mentions-legales")({
  head: () =>
    pageHead({
      path: "/mentions-legales",
      title: "Mentions légales",
      crumb: "Mentions légales",
      description:
        "Qui publie le site du Garage Carrosserie de la Plaine : Garage de la Plaine Sàrl à Denges, son numéro IDE, son hébergement et l’usage de son contenu.",
    }),
  component: MentionsLegales,
});

function MentionsLegales() {
  const mail = (
    <a className="text-link" href={"mailto:" + garage.email}>
      {garage.email}
    </a>
  );
  return (
    <>
      <PageIntro
        label="Mentions légales"
        title="Qui publie ce site."
        description="L’entreprise derrière le site, son hébergement et les règles pour en reprendre le contenu."
      />
      <section className="section">
        <div className="container detail-layout">
          <div className="legal-text">
            <h2>Éditeur du site</h2>
            <p>
              <strong>{garage.legalName}</strong>, qui exploite le {garage.name}
              <br />
              {garage.address}, {garage.locality}, Suisse
            </p>
            <ul>
              <li>Numéro d’identification des entreprises (IDE)&nbsp;: {garage.uid}</li>
              <li>Inscrite au registre du commerce du canton de Vaud, siège à Denges</li>
              <li>
                Téléphone&nbsp;:{" "}
                <a className="text-link" href={garage.phoneHref}>
                  {garage.phone}
                </a>
              </li>
              <li>E-mail&nbsp;: {mail}</li>
            </ul>

            <h2>Conception et réalisation</h2>
            <p>
              Le site a été conçu et réalisé par Lemon,{" "}
              <a className="text-link" href="https://heylemon.ch" target="_blank" rel="noreferrer">
                heylemon.ch
              </a>
              .
            </p>

            <h2>Hébergement</h2>
            <p>
              Le site est hébergé par Netlify, Inc. (États-Unis). Les demandes envoyées par les
              formulaires passent par la plateforme de Lemon et sont enregistrées en Suisse&nbsp;:
              le détail est sur la page{" "}
              <Link className="text-link" to="/confidentialite">
                Confidentialité
              </Link>
              .
            </p>

            <h2>Les informations du site</h2>
            <p>
              Nous vérifions avec soin les informations publiées, mais elles sont données à titre
              indicatif. Les véhicules en stock, leurs prix et leurs équipements viennent de notre
              annonce Autolina et peuvent changer à tout moment&nbsp;: seule une offre écrite du
              garage fait foi.
            </p>
            <p>
              Les liens vers d’autres sites (Suzuki, Autolina, Google Maps, réseaux sociaux…)
              ouvrent des pages sur lesquelles nous n’avons aucune influence&nbsp;: leurs éditeurs
              en sont responsables.
            </p>

            <h2>Droits sur le contenu</h2>
            <p>
              Les textes, les photos du garage et de son équipe et le logo ne peuvent pas être
              repris sans l’accord écrit du garage. Les marques Suzuki, Jubin, WIR et Autolina
              appartiennent à leurs propriétaires.
            </p>
            <p>
              Certaines images d’ambiance (routes, paysages, gestes d’atelier) sont des
              illustrations&nbsp;: elles ne présentent jamais un véhicule à vendre. Le modèle 3D du
              Suzuki S-Cross est une œuvre sous licence libre (CC BY 4.0), dont l’auteur est crédité
              sur la page Suzuki.
            </p>

            <h2>Vos données</h2>
            <p>
              Ce que deviennent les informations que vous nous envoyez, avec qui elles sont
              partagées et vos droits&nbsp;: voir la page{" "}
              <Link className="text-link" to="/confidentialite">
                Confidentialité
              </Link>
              .
            </p>

            <h2>Droit applicable</h2>
            <p>Ce site et son utilisation sont soumis au droit suisse.</p>
          </div>
          <div>
            <h2>Nous contacter</h2>
            <p>
              {garage.legalName} <br />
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
