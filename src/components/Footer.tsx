import { Phone, MapPin, ArrowRight, Star, ExternalLink } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';
import { CITIES } from '../data/citiesData';

interface FooterProps {
  onNavigate: (route: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const linkClick = (e: React.MouseEvent, route: string) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="bg-neutral-950 text-neutral-300 border-t-4 border-red-600 pb-16 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Col 1: Brand & NAP */}
          <div>
            <a
              href="/"
              onClick={(e) => linkClick(e, '/')}
              aria-label={SITE_INFO.brandName}
              className="inline-flex items-center gap-3 mb-4"
            >
              <svg
                viewBox="0 0 48 48"
                className="h-12 w-12 shrink-0"
                role="img"
                aria-label="Emblème Reynier Pro Toit"
              >
                <rect width="48" height="48" rx="6" fill="#C81E1E" />
                <path
                  d="M9 26.5L24 13L39 26.5"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M15 26V36H33V26"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <rect x="29" y="13.5" width="4.5" height="6.5" fill="#FFFFFF" />
                <path d="M21 36V30H27V36" fill="none" stroke="#FFFFFF" strokeWidth="2.2" />
              </svg>
              <div className="leading-tight">
                <p className="font-display font-extrabold text-lg text-white">
                  {SITE_INFO.shortBrand}
                </p>
                <p className="text-xs text-neutral-400">{SITE_INFO.brandName}</p>
              </div>
            </a>
            <p className="text-sm leading-relaxed text-neutral-400 mb-5">
              {SITE_INFO.slogan}
            </p>
            <div className="space-y-2.5 text-sm">
              <a
                href={SITE_INFO.phoneHref}
                className="flex items-center gap-2.5 text-white font-bold text-base hover:text-red-400 transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-red-500 shrink-0" />
                {SITE_INFO.phoneDisplay}
              </a>
              <p className="flex items-start gap-2.5 text-neutral-300">
                <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span>
                  {SITE_INFO.streetAddress}, {SITE_INFO.postalCode} {SITE_INFO.city}
                </span>
              </p>
              <p className="flex items-start gap-2.5 text-neutral-400">
                <Star className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span className="tabular-nums">
                  {SITE_INFO.ratingLocal} ({SITE_INFO.reviewsLocalCount} avis · fiche locale)
                </span>
              </p>
            </div>
          </div>

          {/* Col 2: Services */}
          <div>
            <h3 className="font-display font-bold text-white text-base mb-4">
              Nos prestations
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/couverture-toiture" onClick={(e) => linkClick(e, '/couverture-toiture')} className="hover:text-white transition-colors">
                  Couverture &amp; rénovation de toiture
                </a>
              </li>
              <li>
                <a href="/couverture-toiture" onClick={(e) => linkClick(e, '/couverture-toiture')} className="hover:text-white transition-colors">
                  Recherche &amp; réparation de fuites
                </a>
              </li>
              <li>
                <a href="/couverture-toiture" onClick={(e) => linkClick(e, '/couverture-toiture')} className="hover:text-white transition-colors">
                  Nettoyage &amp; démoussage de toiture
                </a>
              </li>
              <li>
                <a href="/couverture-toiture" onClick={(e) => linkClick(e, '/couverture-toiture')} className="hover:text-white transition-colors">
                  Traitement Dalep 2100 &amp; hydrofugation
                </a>
              </li>
              <li>
                <a href="/couverture-toiture" onClick={(e) => linkClick(e, '/couverture-toiture')} className="hover:text-white transition-colors">
                  Gouttières &amp; zinguerie
                </a>
              </li>
              <li>
                <a href="/couverture-toiture" onClick={(e) => linkClick(e, '/couverture-toiture')} className="hover:text-white transition-colors">
                  Étanchéité de toiture &amp; cheminée
                </a>
              </li>
              <li className="pt-2 border-t border-neutral-800">
                <a href="/travaux-facade" onClick={(e) => linkClick(e, '/travaux-facade')} className="hover:text-white transition-colors">
                  Rénovation de façades, peinture &amp; crépi
                </a>
              </li>
              <li>
                <a href="/travaux-facade" onClick={(e) => linkClick(e, '/travaux-facade')} className="hover:text-white transition-colors">
                  Travaux de maçonnerie générale
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: SEO Cities Mesh */}
          <div>
            <h3 className="font-display font-bold text-white text-base mb-4">
              Villes autour de Crécy (77)
            </h3>
            <ul className="grid grid-cols-1 gap-1.5 text-sm">
              {CITIES.map((city) => (
                <li key={city.slug}>
                  <a
                    href={city.route}
                    onClick={(e) => linkClick(e, city.route)}
                    className="inline-flex items-center gap-1.5 text-neutral-300 hover:text-red-400 transition-colors"
                  >
                    <span>Couvreur {city.name}</span>
                    <span className="text-neutral-500 text-xs tabular-nums">({city.postalCode})</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Navigation, CTA & Fiches */}
          <div>
            <h3 className="font-display font-bold text-white text-base mb-4">
              Devis gratuit &amp; contact
            </h3>
            <p className="text-sm text-neutral-400 leading-relaxed mb-4">
              Contrôle de toiture, déplacement et devis gratuits annoncés (conditions à confirmer auprès de l’artisan).
            </p>
            <div className="space-y-2.5">
              <a
                href="/contact-devis"
                onClick={(e) => linkClick(e, '/contact-devis')}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-red-600 hover:bg-red-700 text-white text-sm font-bold rounded transition-colors"
              >
                Demander un devis gratuit
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={SITE_INFO.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-neutral-800 hover:bg-neutral-700 text-white text-sm font-semibold rounded transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-red-400" />
                {SITE_INFO.phoneDisplay}
              </a>
            </div>
            <ul className="mt-6 space-y-1.5 text-xs text-neutral-400">
              <li>
                <a href="/realisations" onClick={(e) => linkClick(e, '/realisations')} className="hover:text-white transition-colors">
                  Galerie illustrative
                </a>
              </li>
              <li>
                <a href="/zone-intervention" onClick={(e) => linkClick(e, '/zone-intervention')} className="hover:text-white transition-colors">
                  Carte autour de Crécy-la-Chapelle
                </a>
              </li>
              <li>
                <a href="/mentions-legales" onClick={(e) => linkClick(e, '/mentions-legales')} className="hover:text-white transition-colors">
                  Mentions légales &amp; réserves
                </a>
              </li>
            </ul>
            <div className="mt-4 pt-4 border-t border-neutral-800 space-y-1 text-xs">
              <a
                href={SITE_INFO.directoryLinks.proxiArtisan}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-neutral-400 hover:text-white mr-3"
              >
                Proxi Artisan <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href={SITE_INFO.directoryLinks.allovoisins}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-neutral-400 hover:text-white mr-3"
              >
                AlloVoisins <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href={SITE_INFO.directoryLinks.annuaireArtisans}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-neutral-400 hover:text-white"
              >
                Annuaire Artisans <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-neutral-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-400">
          <p className="tabular-nums">
            © {new Date().getFullYear()} {SITE_INFO.brandName} ({SITE_INFO.shortBrand}) — Crécy-la-Chapelle (77580).
          </p>
          <p className="tabular-nums">
            SIREN {SITE_INFO.siren} · rattachement juridique et assurances à confirmer.
          </p>
        </div>
      </div>
    </footer>
  );
}
