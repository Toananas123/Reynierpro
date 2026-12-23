import { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';
import { CertificationsStrip } from './components/CertificationsStrip';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ServiceAreaPage } from './pages/ServiceAreaPage';
import { CitySeoPageView } from './pages/CitySeoPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';
import { getCityByRoute } from './data/citiesData';
import { HOME_FAQS } from './data/siteData';
import { applyPageSeo } from './utils/seo';

function normalizeRoute(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}

export default function App() {
  const [route, setRoute] = useState<string>(() => normalizeRoute(window.location.pathname));

  const navigate = useCallback((nextRoute: string) => {
    const normalized = normalizeRoute(nextRoute);
    if (normalized !== window.location.pathname) {
      window.history.pushState({}, '', normalized);
    }
    setRoute(normalized);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const cityPage = getCityByRoute(route);

    if (cityPage) {
      applyPageSeo({
        title: cityPage.seoTitle,
        description: cityPage.metaDescription,
        route: cityPage.route,
        city: cityPage,
        breadcrumbs: [
          { name: 'Accueil', route: '/' },
          { name: 'Villes autour de Crécy-la-Chapelle', route: '/zone-intervention' },
          { name: `Couvreur ${cityPage.name}`, route: cityPage.route },
        ],
        faqs: cityPage.faqs,
      });
      return;
    }

    switch (route) {
      case '/couverture-toiture':
        applyPageSeo({
          title: 'Couverture, Démoussage & Zinguerie (77) | Artisan Reynierprotoit',
          description:
            'Travaux de couverture, rénovation de toiture, recherche et réparation de fuites, démoussage, traitement Dalep 2100 et hydrofugation, gouttières et étanchéité à Crécy-la-Chapelle (77580). 06 12 80 07 55.',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Couverture et toiture', route: '/couverture-toiture' },
          ],
        });
        break;
      case '/travaux-facade':
        applyPageSeo({
          title: 'Façades, Peinture, Crépi & Maçonnerie (77) | Reynier Pro Toit',
          description:
            'Rénovation de façades, peinture extérieure, crépi et travaux de maçonnerie générale à Crécy-la-Chapelle (77580) et dans les communes voisines de Seine-et-Marne. 06 12 80 07 55.',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Façades & maçonnerie', route: '/travaux-facade' },
          ],
        });
        break;
      case '/realisations':
        applyPageSeo({
          title: 'Galerie & Exemples de Travaux (77) | Artisan Reynierprotoit',
          description:
            'Aperçu des prestations de couverture, démoussage Dalep 2100, zinguerie, étanchéité et rénovation de façade autour de Crécy-la-Chapelle (77580).',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Galerie & exemples', route: '/realisations' },
          ],
        });
        break;
      case '/zone-intervention':
        applyPageSeo({
          title: 'Villes autour de Crécy-la-Chapelle (77) | Artisan Reynierprotoit',
          description:
            'Crécy-la-Chapelle, Voulangis, Villiers-sur-Morin, Bouleurs, Coulommes, Guérard, Quincy-Voisins, Couilly-Pont-aux-Dames, Bailly-Romainvilliers, Serris, Meaux et Coulommiers. 06 12 80 07 55.',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Villes (77)', route: '/zone-intervention' },
          ],
        });
        break;
      case '/contact-devis':
        applyPageSeo({
          title: 'Contact & Devis Gratuit | Artisan Reynierprotoit (77580)',
          description:
            'Demandez un devis gratuit auprès d’Artisan Reynierprotoit / Reynier Pro Toit à Crécy-la-Chapelle (77580). Téléphone : 06 12 80 07 55.',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Contact & Devis', route: '/contact-devis' },
          ],
        });
        break;
      case '/mentions-legales':
        applyPageSeo({
          title: 'Mentions légales | Artisan Reynierprotoit (77580)',
          description:
            'Mentions légales et point de vigilance pour Artisan Reynierprotoit / Reynier Pro Toit, 51 bis route de Férolles, 77580 Crécy-la-Chapelle.',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Mentions légales', route: '/mentions-legales' },
          ],
        });
        break;
      default:
        applyPageSeo({
          title: 'Artisan Reynierprotoit | Couvreur à Crécy-la-Chapelle (77580)',
          description:
            'Couvreur à Crécy-la-Chapelle (77580) et communes voisines : rénovation de toiture, recherche et réparation de fuites, démoussage Dalep 2100, zinguerie, étanchéité, façades et maçonnerie. 06 12 80 07 55.',
          route: '/',
          faqs: HOME_FAQS,
        });
        break;
    }
  }, [route]);

  const renderPage = () => {
    const cityPage = getCityByRoute(route);
    if (cityPage) {
      return <CitySeoPageView city={cityPage} onNavigate={navigate} />;
    }

    switch (route) {
      case '/couverture-toiture':
        return <ServicesPage mode="couverture" onNavigate={navigate} />;
      case '/travaux-facade':
        return <ServicesPage mode="facade" onNavigate={navigate} />;
      case '/realisations':
        return <ProjectsPage onNavigate={navigate} />;
      case '/zone-intervention':
        return <ServiceAreaPage onNavigate={navigate} />;
      case '/contact-devis':
        return <ContactPage onNavigate={navigate} />;
      case '/mentions-legales':
        return <LegalPage onNavigate={navigate} />;
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900">
      <Header currentRoute={route} onNavigate={navigate} overlay={route === '/'} />
      <main className="flex-1">{renderPage()}</main>
      <CertificationsStrip />
      <Footer onNavigate={navigate} />
      <MobileStickyBar onNavigate={navigate} />
    </div>
  );
}
