import { Home as HomeIcon, ChevronRight, AlertTriangle } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';

interface LegalPageProps {
  onNavigate: (route: string) => void;
}

export function LegalPage({ onNavigate }: LegalPageProps) {
  return (
    <div>
      <section className="bg-neutral-950 text-white border-b-4 border-red-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <nav aria-label="Fil d'Ariane" className="flex items-center gap-1.5 text-xs text-neutral-400 mb-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="hover:text-white inline-flex items-center gap-1"
            >
              <HomeIcon className="w-3.5 h-3.5" />
              Accueil
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
            <span className="text-red-400 font-semibold">Mentions légales</span>
          </nav>
          <h1 className="font-display font-black text-3xl sm:text-4xl tracking-tight">
            Mentions légales &amp; point de vigilance
          </h1>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base text-neutral-700 leading-relaxed">
          <div className="bg-amber-50 border border-amber-300 rounded-lg p-5 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <p className="text-sm text-amber-950 leading-relaxed">
              <strong>Point de vigilance :</strong> les informations ci-dessous proviennent de fiches et annuaires tiers consultés publiquement. Le rattachement du nom commercial, du contact, du SIRET et du code NAF <strong>4339Z</strong> (« autres travaux de finition ») doit être confirmé directement auprès de l’exploitant avant toute utilisation contractuelle ou mise en ligne définitive.
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold text-xl text-neutral-900 mb-2">
              1. Identification référencée
            </h2>
            <p className="space-y-1">
              <strong>Appellations relevées :</strong> {SITE_INFO.brandName} / {SITE_INFO.shortBrand}<br />
              <strong>Contact associé (à confirmer) :</strong> {SITE_INFO.contactName}<br />
              <strong>SIREN relevé :</strong> <span className="tabular-nums">{SITE_INFO.siren}</span><br />
              <strong>SIRET relevé :</strong> <span className="tabular-nums">{SITE_INFO.siret}</span> (rattachement à confirmer)<br />
              <strong>Code NAF associé :</strong> {SITE_INFO.apeCode} — {SITE_INFO.apeLabel}<br />
              <strong>Adresse professionnelle référencée :</strong> {SITE_INFO.streetAddress}, {SITE_INFO.postalCode} {SITE_INFO.city}, France.<br />
              <strong>Téléphone affiché :</strong>{' '}
              <a href={SITE_INFO.phoneHref} className="text-red-700 font-semibold tabular-nums">
                {SITE_INFO.phoneDisplay}
              </a>
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold text-xl text-neutral-900 mb-2">
              2. Gestion des demandes de devis et données personnelles
            </h2>
            <p>
              Les informations saisies dans le formulaire de devis (nom, téléphone, e-mail facultatif, commune et description du projet) sont enregistrées localement dans votre navigateur à des fins de démonstration. En production, elles devront être transmises uniquement à l’exploitant pour répondre aux demandes de devis conformément au RGPD.
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold text-xl text-neutral-900 mb-2">
              3. Sources des avis, tarifs et visuels
            </h2>
            <p>
              La note locale ({SITE_INFO.ratingLocal} pour {SITE_INFO.reviewsLocalCount} avis) et la note AlloVoisins ({SITE_INFO.ratingAllovoisins} pour {SITE_INFO.reviewsAllovoisinsCount} avis, chantier non confié) sont présentées séparément et ne sont pas fusionnées. Aucune grille tarifaire n’est publiée comme tarif actuel. Les visuels affichés sont des illustrations en attente de validation des droits d’utilisation des photos propres à l’artisan.
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold text-xl text-neutral-900 mb-2">
              4. Assurances et qualifications
            </h2>
            <p>
              Aucune certification active ni attestation d’assurance décennale n’ayant pu être établie indépendamment, les justificatifs adaptés aux travaux réalisés doivent être demandés directement à l’artisan avant le lancement de tout chantier.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
