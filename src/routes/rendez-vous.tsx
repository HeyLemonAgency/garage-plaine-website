import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, photos } from "@/components/garage/sections";
import { AppointmentPlanner } from "@/components/garage/appointment";
import { OpenStatus, TeamMember } from "@/components/garage/people";
import { HoursTime } from "@/components/garage/contact";
import { garage, onlineBooking, team } from "@/lib/garage";
import { pageHead } from "@/lib/seo";
import { appointmentTopics, isTopicId, type TopicId } from "@/lib/appointment";
import { isListingPath } from "@/lib/autolina";

type RendezVousSearch = {
  besoin?: TopicId;
  /** One of the needs of that service (« Devis peinture ou réparation »), already chosen. */
  precision?: string;
  annonce?: string;
  selection?: string;
};

export const Route = createFileRoute("/rendez-vous")({
  validateSearch: (search: Record<string, unknown>): RendezVousSearch => {
    const besoin = search["besoin"];
    const annonce = search["annonce"];
    // "Ma sélection": several listings, comma-separated; anything else is dropped.
    const selection =
      typeof search["selection"] === "string"
        ? search["selection"].split(",").filter(isListingPath).slice(0, 6).join(",")
        : "";
    const precision = search["precision"];
    const needs: readonly string[] | undefined = isTopicId(besoin)
      ? appointmentTopics.find((t) => t.id === besoin)?.needs
      : undefined;
    return {
      ...(isTopicId(besoin) ? { besoin } : {}),
      ...(typeof precision === "string" && needs?.includes(precision) ? { precision } : {}),
      ...(typeof annonce === "string" && isListingPath(annonce) ? { annonce } : {}),
      ...(selection ? { selection } : {}),
    };
  },
  head: () =>
    pageHead({
      path: "/rendez-vous",
      title: "Prendre rendez-vous à Denges",
      crumb: "Rendez-vous",
      description: onlineBooking
        ? "Demandez en ligne un rendez-vous à l’atelier, à la carrosserie ou un essai au Garage Carrosserie de la Plaine à Denges ; le garage confirme."
        : "Prenez rendez-vous par téléphone avec l’atelier, la carrosserie ou le service vente du Garage Carrosserie de la Plaine à Denges.",
    }),
  component: RendezVous,
});

/** "/fr/iframe/auto/audi-a4/5152798" -> "Annonce Autolina n° 5152798 (Audi A4)". */
function listingLabel(path: string): string {
  const [, , , , slug = "", id = ""] = path.split("/");
  const name = slug
    .split("-")
    .filter(Boolean)
    .map((w) => (w.length <= 3 ? w.toUpperCase() : w[0]?.toUpperCase() + w.slice(1)))
    .join(" ");
  return `Annonce Autolina n° ${id}${name ? ` (${name})` : ""}`;
}

/** What each service is called for, in the order shown when no service was chosen. */
const desks = [
  { id: "atelier", note: "Entretien, réparations, pneus, climatisation, véhicules électriques" },
  { id: "carrosserie", note: "Sinistre, réparation, peinture ou devis" },
  { id: "vente", note: "Essai sur route, offre, reprise de votre voiture" },
] as const satisfies readonly { id: TopicId; note: string }[];

/**
 * Online booking switched off (onlineBooking, the garage's request of 03.12.2026): the page
 * gives each service's number instead of the planner, the requested one first.
 */
function PhoneBooking({ besoin, listings }: { besoin?: TopicId; listings: string[] }) {
  const chosen = besoin ?? (listings.length ? "vente" : undefined);
  const ordered = [...desks].sort((a, b) => Number(b.id === chosen) - Number(a.id === chosen));
  return (
    <>
      <PageIntro
        label="Rendez-vous"
        title="Votre rendez-vous, par téléphone."
        description="Appelez le service concerné : la personne qui s’occupera de vous fixe le rendez-vous avec vous."
        image={{
          src: photos.workshopTour,
          alt: "L’atelier du garage : poste de diagnostic et voiture en entretien",
          position: "70% 50%",
        }}
        compact
      >
        <OpenStatus className="intro-status" />
      </PageIntro>
      <section className="section planner-section">
        <div className="container">
          {listings.length > 0 && (
            <p className="booking-listing">
              {listings.length > 1
                ? "Pour les annonces qui vous intéressent, indiquez au téléphone : "
                : "Pour l’annonce qui vous intéresse, indiquez au téléphone : "}
              <strong>{listings.map(listingLabel).join(" ; ")}</strong>
            </p>
          )}
          <div className="staff-grid booking-grid">
            {ordered.map((d) => (
              <TeamMember key={d.id} contact={team[d.id]} note={d.note} chosen={d.id === chosen} />
            ))}
          </div>
          <ul className="booking-hours" aria-label="Horaires">
            {garage.hours.map(([day, time]) => (
              <li key={day}>
                <strong>{day}</strong> <HoursTime time={time} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

function RendezVous() {
  const { besoin, precision, annonce, selection } = Route.useSearch();
  const listings = selection ? selection.split(",") : annonce ? [annonce] : [];
  if (!onlineBooking) return <PhoneBooking {...(besoin ? { besoin } : {})} listings={listings} />;
  return (
    <>
      <PageIntro
        label="Rendez-vous"
        title="Votre rendez-vous, en quatre étapes."
        description="Dites-nous ce dont vous avez besoin et quand cela vous arrange. La bonne personne vous confirme le rendez-vous."
        image={{
          src: photos.workshopTour,
          alt: "L’atelier du garage : poste de diagnostic et voiture en entretien",
          position: "70% 50%",
        }}
        compact
      >
        <OpenStatus className="intro-status" />
      </PageIntro>
      <section className="section planner-section">
        <div className="container">
          <AppointmentPlanner
            {...(besoin
              ? { initialTopic: besoin }
              : listings.length
                ? { initialTopic: "vente" as const }
                : {})}
            {...(listings.length ? { initialVehicle: listings.map(listingLabel).join(" ; ") } : {})}
            {...(precision
              ? { initialNeed: precision }
              : listings.length && (besoin ?? "vente") === "vente"
                ? { initialNeed: "Essai sur route" }
                : {})}
          />
        </div>
      </section>
    </>
  );
}
