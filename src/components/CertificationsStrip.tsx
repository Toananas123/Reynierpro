import { MapPin, Star, FileCheck2 } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';

export function CertificationsStrip() {
  return (
    <section
      aria-label="Repères locaux"
      className="bg-white border-b border-neutral-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-9">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-neutral-200">
          {/* 1. Artisan local */}
          <div className="flex items-center justify-center md:justify-start gap-4 py-5 md:py-2 md:pr-8">
            <div className="w-14 h-14 rounded-lg bg-neutral-950 text-white flex items-center justify-center shrink-0">
              <MapPin className="w-7 h-7 text-red-500" />
            </div>
            <div>
              <p className="font-bold text-lg sm:text-xl text-neutral-900 leading-snug">
                Couvreur local (77)
              </p>
              <p className="text-sm text-neutral-600 mt-0.5 tabular-nums">
                {SITE_INFO.city} · {SITE_INFO.postalCode}
              </p>
            </div>
          </div>

          {/* 2. Note locale 4,9/5 */}
          <div className="flex items-center justify-center gap-4 py-5 md:py-2 md:px-8">
            <div className="w-14 h-14 rounded-lg bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center shrink-0">
              <Star className="w-7 h-7 fill-amber-400 text-amber-500" />
            </div>
            <div>
              <p className="font-bold text-lg sm:text-xl text-neutral-900 leading-snug tabular-nums">
                {SITE_INFO.ratingLocal} · {SITE_INFO.reviewsLocalCount} avis
              </p>
              <p className="text-sm text-neutral-600 mt-0.5">
                Fiche locale consultée
              </p>
            </div>
          </div>

          {/* 3. Devis gratuit */}
          <div className="flex items-center justify-center md:justify-end gap-4 py-5 md:py-2 md:pl-8">
            <div className="w-14 h-14 rounded-lg bg-red-50 border border-red-200 text-red-600 flex items-center justify-center shrink-0">
              <FileCheck2 className="w-7 h-7" />
            </div>
            <div>
              <p className="font-bold text-lg sm:text-xl text-neutral-900 leading-snug">
                Devis &amp; contrôle gratuits
              </p>
              <p className="text-sm text-neutral-600 mt-0.5">
                Annoncés (à confirmer)
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
