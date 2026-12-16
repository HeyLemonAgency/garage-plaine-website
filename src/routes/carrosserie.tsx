import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Phone, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageIntro, photos } from "@/components/garage/sections";
import { BodyworkSection } from "@/components/garage/bodywork";
import { FaqSection } from "@/components/garage/faq";
import { ContactBand } from "@/components/garage/contact";
import { faqs, garage, team } from "@/lib/garage";
import { WhatsAppIcon, whatsappHref } from "@/components/garage/people";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/carrosserie")({
  head: () =>
    pageHead({
      path: "/carrosserie",
      title: "Carrosserie à Denges",
      crumb: "Carrosserie",
      description:
        "Carrosserie à Denges : sinistres réglés avec votre assurance, 5 véhicules de remplacement, peinture et detailing. Travaux garantis, selon conditions.",
      faqs: faqs.carrosserie,
    }),
  component: Carrosserie,
});

function Carrosserie() {
  return (
    <>
      <PageIntro
        label="Carrosserie"
        title="Votre carrosserie à Denges."
        description="Sinistre, peinture, detailing : nous réparons votre voiture et réglons les formalités avec votre assurance. Cinq véhicules de remplacement vous gardent mobile."
        image={{
          src: photos.bodyworkFront,
          alt: "Une Lamborghini vert lime devant la Carrosserie de la Plaine, à Denges",
          position: "50% 66%",
        }}
        actions={
          <>
            <Button asChild variant="premium">
              <Link
                to="/rendez-vous"
                search={{ besoin: "carrosserie", precision: "Devis peinture ou réparation" }}
              >
                Demander un devis <ArrowRight />
              </Link>
            </Button>
            <a
              className="hero-ghost"
              href={whatsappHref(
                team.carrosserie,
                "Bonjour, pour la carrosserie (Marco Da Silva) : voici des photos des dégâts de ma voiture.",
              )}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon /> Photos par WhatsApp
              <span className="sr-only"> (nouvel onglet)</span>
            </a>
            <a className="hero-ghost" href={garage.phoneHref}>
              <Phone /> {garage.phone}
            </a>
            <a
              className="hero-ghost"
              href={team.carrosserie.mobileHref}
              aria-label={`Appeler ${team.carrosserie.name} au ${team.carrosserie.mobile}`}
            >
              <Smartphone /> {team.carrosserie.mobile}
            </a>
          </>
        }
      />
      <BodyworkSection />
      <FaqSection
        items={faqs.carrosserie}
        title="Carrosserie : vos questions."
        intro="Assurance, véhicule de remplacement, garanties et pare-brise."
      />
      <ContactBand trade="carrosserie" />
    </>
  );
}
