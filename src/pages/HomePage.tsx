import { useState } from 'react';
import { Phone, ArrowRight, MapPin, Star, ZoomIn, ShieldAlert } from 'lucide-react';
import {
  SITE_INFO,
  IMAGES,
  ROOFING_SERVICES,
  FACADE_SERVICES,
  PROJECTS,
  GALLERY_PHOTOS,
  VERIFIED_REVIEWS_HIGHLIGHTS,
  PROCESS_STEPS,
  HOME_FAQS,
} from '../data/siteData';
import { CITIES } from '../data/citiesData';
import { SafeImage } from '../components/SafeImage';
import { InteractiveZoneMap } from '../components/InteractiveZoneMap';
import { FaqAccordion } from '../components/FaqAccordion';
import { QuoteForm } from '../components/QuoteForm';
import { LightboxModal } from '../components/LightboxModal';

interface HomePageProps {
  onNavigate: (route: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const scrollToDevis = () => {
    const el = document.getElementById('devis-rapide');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* 1. HERO FULL-BLEED */}
      <section className="relative bg-neutral-950 text-white overflow-hidden min-h-[640px] lg:min-h-[720px] flex items-center">
        <SafeImage
          src={IMAGES.heroRoof}
          alt="Toiture en tuiles rénovée à Crécy-la-Chapelle et dans le Pays Créçois en Seine-et-Marne"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/62 to-black/28"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/65 via-transparent to-black/45"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-32 pb-16 sm:pt-40 sm:pb-24">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-red-400 tracking-wide mb-4">
              Crécy-la-Chapelle (77580) · Pays Créçois · Seine-et-Marne (77)
            </p>

            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[56px] leading-[1.08] tracking-tight text-white mb-6">
              Artisan Reynierprotoit, votre couvreur à Crécy-la-Chapelle.
            </h1>

            <p className="text-base sm:text-lg text-neutral-100 leading-relaxed max-w-xl mb-6 font-normal">
              Travaux de couverture et rénovation de toiture, recherche et réparation de fuites, démoussage et traitement antimousse Dalep 2100, gouttières, zinguerie, étanchéité de toiture et de cheminée, façades et maçonnerie.
            </p>

            <p className="inline-flex items-center gap-2 text-sm text-amber-300 font-semibold mb-8 tabular-nums">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400 shrink-0" />
              <span>{SITE_INFO.ratingLocal} sur {SITE_INFO.reviewsLocalCount} avis (fiche locale consultée)</span>
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={scrollToDevis}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-medium text-base rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap shrink-0"
              >
                <span>Demander un devis gratuit</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-white hover:bg-neutral-100 text-neutral-950 font-bold text-base rounded-sm transition-colors tabular-nums whitespace-nowrap shrink-0"
              >
                <Phone className="w-5 h-5 text-red-600" />
                <span>{SITE_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. NOS DEUX PÔLES DE PRESTATIONS */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-neutral-900 tracking-tight leading-tight">
              Couverture, zinguerie, façades et maçonnerie
            </h2>
            <p className="text-base text-neutral-600 mt-3 leading-relaxed">
              Prestations annoncées par Reynier Pro Toit / Artisan Reynierprotoit à Crécy-la-Chapelle (77580) et dans les communes environnantes de Seine-et-Marne.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
            {/* Couverture & Toiture */}
            <article className="flex flex-col border-b border-neutral-200 pb-8 lg:border-b-0 lg:pb-0">
              <div className="aspect-[16/10] overflow-hidden bg-neutral-100 mb-6">
                <SafeImage
                  src={IMAGES.couvertureChantier}
                  alt="Artisan couvreur réalisant la pose et la rénovation de tuiles en Seine-et-Marne"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-neutral-900 mb-3">
                Couverture et toiture
              </h3>
              <p className="text-neutral-600 text-sm sm:text-base leading-relaxed mb-5">
                De la recherche de fuite à la rénovation complète, en passant par le démoussage, le traitement antimousse Dalep 2100 avec hydrofugation, la zinguerie et l’étanchéité de cheminée.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-neutral-800 border-t border-neutral-200 pt-5 mb-7">
                {ROOFING_SERVICES.map((s) => (
                  <li key={s.id} className="py-1 border-b border-neutral-100">
                    {s.title}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onNavigate('/couverture-toiture')}
                className="self-start inline-flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-medium text-sm rounded-sm transition-colors"
              >
                <span>Découvrir nos prestations toiture</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </article>

            {/* Façade & Maçonnerie */}
            <article className="flex flex-col">
              <div className="aspect-[16/10] overflow-hidden bg-neutral-100 mb-6">
                <SafeImage
                  src={IMAGES.facadeChantier}
                  alt="Rénovation de façade avec enduit, pierre naturelle et crépi"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-neutral-900 mb-3">
                Façades, peinture, crépi &amp; maçonnerie
              </h3>
              <p className="text-neutral-600 text-sm sm:text-base leading-relaxed mb-5">
                En complément des travaux de toiture, les profils consultés mentionnent la rénovation de façades (peinture extérieure et crépi) ainsi que des travaux de maçonnerie générale.
              </p>
              <ul className="grid grid-cols-1 gap-y-2 text-sm text-neutral-800 border-t border-neutral-200 pt-5 mb-7">
                {FACADE_SERVICES.map((s) => (
                  <li key={s.id} className="py-1 border-b border-neutral-100">
                    {s.title}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onNavigate('/travaux-facade')}
                className="self-start inline-flex items-center gap-2 px-6 py-3 bg-neutral-900 hover:bg-red-700 text-white font-medium text-sm rounded-sm transition-colors"
              >
                <span>Voir façades &amp; maçonnerie</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </article>
          </div>
        </div>
      </section>

      {/* 3. BANDEAU D'APPEL ROUGE */}
      <section className="bg-red-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl mb-1.5">
              Contrôle de toiture, déplacement et devis gratuits*
            </h2>
            <p className="text-red-100 text-sm sm:text-base tabular-nums">
              {SITE_INFO.streetAddress}, {SITE_INFO.postalCode} {SITE_INFO.city} · *Conditions annoncées à confirmer par téléphone
            </p>
          </div>
          <a
            href={SITE_INFO.phoneHref}
            className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-white hover:bg-neutral-100 text-neutral-950 font-bold text-base rounded-sm transition-colors tabular-nums whitespace-nowrap shrink-0"
          >
            <Phone className="w-5 h-5 text-red-600" />
            <span>{SITE_INFO.phoneDisplay}</span>
          </a>
        </div>
      </section>

      {/* 4. EXEMPLES D'INTERVENTIONS & GALERIE */}
      <section id="nos-realisations" className="py-16 sm:py-24 bg-neutral-50 border-b border-neutral-200 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-red-700 mb-2">
                Interventions types · Pays Créçois (77)
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-neutral-900 tracking-tight">
                Aperçu des prestations couvertes
              </h2>
              <p className="text-base text-neutral-600 mt-2">
                Visuels illustratifs des travaux de couverture, démoussage Dalep 2100, zinguerie et rénovation de façade proposés autour de Crécy-la-Chapelle.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/realisations')}
              className="inline-flex items-center gap-2 text-sm font-medium text-red-700 hover:text-red-800 whitespace-nowrap shrink-0"
            >
              <span>Voir la galerie complète</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
            {PROJECTS.map((project) => (
              <article key={project.id} className="group bg-white border border-neutral-200 rounded-md overflow-hidden flex flex-col">
                <div className="aspect-[4/3] overflow-hidden bg-neutral-200">
                  <SafeImage
                    src={project.image}
                    alt={project.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-xs font-medium text-neutral-500 mb-1.5">
                    <span className="text-red-700 font-semibold">{project.categoryLabel}</span>
                    <span aria-hidden="true"> · </span>
                    <button
                      type="button"
                      onClick={() => onNavigate(`/couvreur-${project.citySlug}`)}
                      className="hover:text-red-700 hover:underline transition-colors"
                    >
                      {project.city}
                    </button>
                  </p>
                  <h3 className="font-display font-bold text-lg text-neutral-900 leading-snug mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed flex-1">
                    {project.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="border-t border-neutral-200 pt-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
              <div>
                <h3 className="font-display font-bold text-2xl text-neutral-900">
                  Galerie photo illustrative
                </h3>
                <p className="text-sm text-neutral-600 mt-1">
                  Cliquez sur une photo pour l’agrandir. Les photos personnelles de chantiers pourront être intégrées après accord de l’artisan.
                </p>
              </div>
              <span className="text-xs font-semibold text-neutral-500 tabular-nums whitespace-nowrap">
                {GALLERY_PHOTOS.length} photos
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {GALLERY_PHOTOS.map((photo, index) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="group relative aspect-[4/3] overflow-hidden rounded-md bg-neutral-200 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                >
                  <SafeImage
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
                  <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-black/55 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-3.5 h-3.5" />
                  </span>
                  <div className="absolute bottom-2.5 left-2.5 right-2.5">
                    <p className="text-[10px] font-medium text-red-300 leading-tight">
                      {photo.categoryLabel}
                    </p>
                    <p className="text-xs font-bold text-white leading-snug">
                      {photo.label}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. DÉROULEMENT & AVIS / TRANSPARENCE */}
      <section className="py-16 sm:py-24 bg-neutral-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          {/* Déroulement */}
          <div className="lg:col-span-5">
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight mb-8">
              Comment se déroule votre projet
            </h2>
            <ol className="divide-y divide-neutral-800 border-t border-b border-neutral-800">
              {PROCESS_STEPS.map((step) => (
                <li key={step.number} className="py-5 flex gap-5">
                  <span className="font-display font-bold text-xl text-red-500 tabular-nums shrink-0 w-8">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="font-medium text-base text-white mb-1">{step.title}</h3>
                    <p className="text-sm text-neutral-300 leading-relaxed">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Avis & Repères */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-3 mb-8">
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight">
                Avis clients &amp; repères
              </h2>
              <p className="text-xs text-neutral-400 font-medium tabular-nums">
                SIREN {SITE_INFO.siren} (à confirmer)
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {VERIFIED_REVIEWS_HIGHLIGHTS.map((item, idx) => (
                <div
                  key={item.title}
                  className="bg-neutral-900 border border-neutral-800 p-6 flex flex-col justify-between"
                >
                  <div>
                    {idx === 3 ? (
                      <ShieldAlert className="w-5 h-5 text-amber-400 mb-3" />
                    ) : (
                      <Star className="w-5 h-5 text-amber-400 mb-3" />
                    )}
                    <h3 className="font-display font-bold text-base text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-neutral-300 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. ZONE D'INTERVENTION AUTOUR DE CRÉCY-LA-CHAPELLE */}
      <section className="py-16 sm:py-24 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-neutral-900 tracking-tight">
              Villes autour de Crécy-la-Chapelle (77)
            </h2>
            <p className="text-base text-neutral-600 mt-3 leading-relaxed">
              Pages locales dédiées aux communes voisines du Pays Créçois, de la vallée du Grand Morin, du Val d’Europe, de Meaux et de Coulommiers.
            </p>
          </div>

          <InteractiveZoneMap onNavigate={onNavigate} />

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-neutral-200">
            {CITIES.map((city) => (
              <a
                key={city.slug}
                href={city.route}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(city.route);
                }}
                className="group p-5 border-r border-b border-neutral-200 hover:bg-red-50/40 transition-colors flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-neutral-500 tabular-nums mb-1 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-red-600 shrink-0" />
                    {city.postalCode} · {city.driveTime}
                  </p>
                  <h3 className="font-display font-bold text-base text-neutral-900 group-hover:text-red-700 transition-colors">
                    Couvreur {city.name}
                  </h3>
                </div>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-red-700">
                  Consulter la page
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="py-16 sm:py-20 bg-neutral-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-neutral-900 tracking-tight mb-8">
            Questions fréquentes
          </h2>
          <FaqAccordion items={HOME_FAQS} />
        </div>
      </section>

      {/* 8. CONTACT & DEVIS */}
      <section id="devis-rapide" className="py-16 sm:py-24 bg-red-700 text-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight leading-tight mb-5">
              Un projet de toiture ou de façade autour de Crécy-la-Chapelle ?
            </h2>
            <p className="text-base text-red-100 leading-relaxed mb-8">
              Contactez {SITE_INFO.brandName} ({SITE_INFO.shortBrand}) pour convenir d’un contrôle de toiture et d’un devis gratuit à Crécy-la-Chapelle ou dans une commune voisine du 77.
            </p>

            <div className="space-y-3 border-t border-red-500/60 pt-6">
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center gap-3 text-white font-display font-bold text-3xl sm:text-4xl hover:text-red-100 transition-colors tabular-nums"
              >
                <Phone className="w-7 h-7 shrink-0" />
                {SITE_INFO.phoneDisplay}
              </a>
              <p className="text-sm text-red-100">{SITE_INFO.hoursDetail}</p>
              <p className="text-sm text-red-100">{SITE_INFO.emergencyNote}</p>
              <p className="text-sm text-red-100">
                {SITE_INFO.streetAddress}, {SITE_INFO.postalCode} {SITE_INFO.city}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 text-neutral-900">
            <QuoteForm
              title="Recevoir mon devis gratuit"
              subtitle="Échange direct avec l’artisan, sans engagement."
            />
          </div>
        </div>
      </section>

      <LightboxModal
        photos={GALLERY_PHOTOS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
