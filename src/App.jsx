import { useEffect, useLayoutEffect, useState } from 'react';
import Navbar from './components/navigation/Navbar';
import Footer from './components/layout/Footer';
import FloatingContactButtons from './components/common/FloatingContactButtons';
import Home from './pages/Home/Home';
import About from './pages/About/About';
import ProductMaterialPage from './pages/Products/ProductMaterialPage';
import ProductDescriptionPage from './pages/Products/ProductDescriptionPage';
import GradeDetailPage from './pages/Products/GradeDetailPage';
import MaterialLandingPage from './pages/Materials/MaterialLandingPage';
import QualityPage from './pages/Quality/QualityPage';
import CertificateViewerPage from './pages/Certificates/CertificateViewerPage';
import ContactPage from './pages/Contact/ContactPage';
import ProductTypeDetailPage from './pages/Products/ProductTypeDetailPage';
import { getCertificateBySlug } from './data/certificates';
import { getGradeDetail } from './data/gradeDetails';
import { getMaterialLandingData } from './data/materialLandingPages';
import { QUALITY_PAGE_CONTENT } from './data/qualityPages';
import { getProductDescriptionEntry } from './data/productDescriptions';
import { getProductBySlug } from './data/productMaterials';
import { getProductTypeDetail } from './data/productTypeDetails';
import { getNavigateEventName, navigateTo, parseRoute } from './utils/router';
import { applySeoMetadata } from './utils/seoMeta';
import { getMaterialSeoUrl, getProductCategorySeoUrl } from './utils/seoRoutes';

const HOME_TITLE =
  'Royal Steel – Stockist & Suppliers of Ferrous & Non-Ferrous Metals in Mumbai';
const HOME_DESCRIPTION =
  'Royal Steel is an ISO 9001:2015 certified stockist and supplier of ferrous and non-ferrous metals in Mumbai, offering stainless steel, carbon steel, alloy steel, nickel alloy pipes, flanges, fasteners, fittings, sheets, plates, and bars.';
const ABOUT_TITLE =
  'About Us | Royal Steel – Stockist & Suppliers of Ferrous & Non-Ferrous Metals';
const ABOUT_DESCRIPTION =
  'Learn about Royal Steel, an ISO 9001:2015 certified industrial metal stockist and supplier headquartered at 1st Kumbharwada, Mumbai.';

const TOP_LEVEL_SECTION_HASHES = new Set([
  '#home',
  '#about',
  '#product',
  '#material',
  '#quality',
  '#certificates',
]);

function isProductHierarchyPage(page) {
  return (
    page === 'product' ||
    page === 'product-detail' ||
    page === 'grade-detail' ||
    page === 'type-detail' ||
    page === 'material-landing' ||
    page === 'quality' ||
    page === 'certificate' ||
    page === 'contact'
  );
}

function scrollPageToTopInstant() {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

function normalizeLegacyCanonicalUrl(parsedRoute) {
  if (typeof window === 'undefined') return;
  if (
    isProductHierarchyPage(parsedRoute.page) &&
    parsedRoute.canonicalPath &&
    window.location.pathname !== parsedRoute.canonicalPath
  ) {
    window.history.replaceState(
      {},
      '',
      `${parsedRoute.canonicalPath}${parsedRoute.hash || ''}`
    );
  }
}

export default function App() {
  const [route, setRoute] = useState(() => {
    const initial = parseRoute();
    normalizeLegacyCanonicalUrl(initial);
    return initial;
  });

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const syncRoute = () => {
      const next = parseRoute();
      normalizeLegacyCanonicalUrl(next);

      if (next.hash === '#get-quote' || next.hash === '#contact') {
        setRoute((prev) =>
          isProductHierarchyPage(next.page)
            ? { ...next }
            : prev.page === 'about'
              ? { ...prev, hash: next.hash }
              : { ...next }
        );
        return;
      }

      setRoute({ ...next });
    };

    // Route top-level Home/About links clicked inside Footer while on /products/*
    const handleDocumentHashClicks = (event) => {
      const anchor = event.target?.closest?.('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || !TOP_LEVEL_SECTION_HASHES.has(href)) return;
      if (
        window.location.pathname.startsWith('/products') ||
        window.location.pathname.startsWith('/materials') ||
        window.location.pathname.startsWith('/quality') ||
        window.location.pathname.startsWith('/certificates') ||
        window.location.pathname.startsWith('/contact') ||
        window.location.pathname === '/about'
      ) {
        event.preventDefault();
        navigateTo(href === '#home' ? '/' : `/${href}`);
      }
    };

    const navEvent = getNavigateEventName();
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    window.addEventListener(navEvent, syncRoute);
    document.addEventListener('click', handleDocumentHashClicks);

    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener(navEvent, syncRoute);
      document.removeEventListener('click', handleDocumentHashClicks);
    };
  }, []);

  // Global post-render scroll manager: resets to (0, 0) on every page-to-page navigation
  // while preserving smooth scrolling for in-page section anchors (#get-quote, #contact, etc.)
  useLayoutEffect(() => {
    const hash = route.hash;
    const isTopOfPageRoute = !hash || hash === '#home' || hash === '#about';

    if (isTopOfPageRoute) {
      scrollPageToTopInstant();
      const rafId = window.requestAnimationFrame(scrollPageToTopInstant);
      return () => window.cancelAnimationFrame(rafId);
    }

    const targetId = hash.slice(1);
    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      });
    });

    return () => {
      window.cancelAnimationFrame(raf1);
      if (raf2) window.cancelAnimationFrame(raf2);
    };
  }, [route]);

  // Dynamic On-Page SEO metadata + canonical + BreadcrumbList JSON-LD
  useEffect(() => {
    if (route.page === 'about') {
      applySeoMetadata({
        title: ABOUT_TITLE,
        description: ABOUT_DESCRIPTION,
        canonicalPath: '/#about',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/#about' },
        ],
      });
      return;
    }

    if (route.page === 'grade-detail') {
      const detail = getGradeDetail(route.slug, route.materialSlug, route.gradeSlug);
      if (detail) {
        const catPath = getProductCategorySeoUrl(detail.product.slug);
        const matPath = getMaterialSeoUrl(detail.product.slug, detail.material.id);
        applySeoMetadata({
          title: `${detail.gradeName} ${detail.product.name} (${detail.material.name}) | Royal Steel Mumbai`,
          description: `${detail.gradeName} (${detail.uns}) ${detail.material.name} ${detail.product.name} under ${detail.astmSpec}. Supplied by Royal Steel, ISO 9001:2015 certified metal stockist in Mumbai.`,
          canonicalPath: route.canonicalPath,
          breadcrumbs: [
            { name: 'Home', path: '/' },
            { name: 'Products', path: '/#product' },
            { name: detail.product.name, path: catPath },
            { name: detail.materialHeading, path: matPath },
            { name: detail.gradeName, path: route.canonicalPath },
          ],
        });
      }
      return;
    }

    if (route.page === 'type-detail') {
      const detail = getProductTypeDetail(route.slug, route.materialSlug, route.typeSlug);
      if (detail) {
        const catPath = getProductCategorySeoUrl(detail.product.slug);
        const matPath = getMaterialSeoUrl(detail.product.slug, detail.material.id);
        applySeoMetadata({
          title: `${detail.material.name} ${detail.typeItem.name} | Royal Steel Mumbai`,
          description: `${detail.material.name} ${detail.typeItem.name} (${detail.profile.dimensionalStandards}). ${detail.profile.geometryPurpose}`,
          canonicalPath: route.canonicalPath,
          breadcrumbs: [
            { name: 'Home', path: '/' },
            { name: 'Products', path: '/#product' },
            { name: detail.product.name, path: catPath },
            { name: detail.materialHeading, path: matPath },
            { name: detail.typeItem.name, path: route.canonicalPath },
          ],
        });
      }
      return;
    }

    if (route.page === 'product-detail') {
      const entry = getProductDescriptionEntry(route.slug, route.materialSlug);
      const catPath = getProductCategorySeoUrl(entry.product.slug);
      applySeoMetadata({
        title: `${entry.heading} Stockist & Supplier in Mumbai | Royal Steel`,
        description: `${entry.intro} Applicable specification: ${entry.astmSpec}.`,
        canonicalPath: route.canonicalPath,
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/#product' },
          { name: entry.product.name, path: catPath },
          { name: entry.heading, path: route.canonicalPath },
        ],
      });
      return;
    }

    if (route.page === 'contact') {
      applySeoMetadata({
        title: 'Contact Us | Royal Steel – Stockist & Suppliers of Ferrous & Non-Ferrous Metals',
        description:
          'Contact Royal Steel in Mumbai (+91 84509 15654, royalsteelmumbai@gmail.com) for stainless steel, carbon steel, alloy steel, and nickel alloy product inquiries and quotations.',
        canonicalPath: '/contact',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Contact Us', path: '/contact' },
        ],
      });
      return;
    }

    if (route.page === 'quality') {
      const qData =
        QUALITY_PAGE_CONTENT[route.slug] || QUALITY_PAGE_CONTENT['quality-assurance'];
      applySeoMetadata({
        title: qData.seoTitle,
        description: qData.seoDescription,
        canonicalPath: route.canonicalPath,
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Quality', path: '/quality/quality-assurance' },
          { name: `${qData.h1Prefix} ${qData.h1Accent}`, path: route.canonicalPath },
        ],
      });
      return;
    }

    if (route.page === 'certificate') {
      const cert = getCertificateBySlug(route.slug);
      applySeoMetadata({
        title: cert.seoTitle,
        description: cert.seoDescription,
        canonicalPath: cert.href,
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Certificates', path: cert.href },
          { name: cert.title, path: cert.href },
        ],
      });
      return;
    }

    if (route.page === 'material-landing') {
      const materialData = getMaterialLandingData(route.materialSlug);
      applySeoMetadata({
        title: materialData.seoTitle,
        description: materialData.seoDescription,
        canonicalPath: materialData.canonicalPath,
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Materials', path: '/#material' },
          { name: materialData.name, path: materialData.canonicalPath },
        ],
      });
      return;
    }

    if (route.page === 'product') {
      const product = getProductBySlug(route.slug);
      applySeoMetadata({
        title: `${product.headingPrefix} ${product.headingAccent} | Royal Steel Mumbai`,
        description: `${product.description} Explore ${product.materials.length} verified material categories supplied by Royal Steel, Mumbai.`,
        canonicalPath: route.canonicalPath,
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/#product' },
          { name: product.name, path: route.canonicalPath },
        ],
      });
      return;
    }

    applySeoMetadata({
      title: HOME_TITLE,
      description: HOME_DESCRIPTION,
      canonicalPath: '/',
      breadcrumbs: [{ name: 'Home', path: '/' }],
    });
  }, [route]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-royal-black overflow-x-clip">
      <Navbar />
      <div className="flex-1">
        {route.page === 'about' ? (
          <About />
        ) : route.page === 'grade-detail' ? (
          <GradeDetailPage
            productSlug={route.slug}
            materialSlug={route.materialSlug}
            gradeSlug={route.gradeSlug}
          />
        ) : route.page === 'type-detail' ? (
          <ProductTypeDetailPage
            productSlug={route.slug}
            materialSlug={route.materialSlug}
            typeSlug={route.typeSlug}
          />
        ) : route.page === 'product-detail' ? (
          <ProductDescriptionPage
            productSlug={route.slug}
            materialSlug={route.materialSlug}
          />
        ) : route.page === 'quality' ? (
          <QualityPage />
        ) : route.page === 'certificate' ? (
          <CertificateViewerPage certificateSlug={route.slug} />
        ) : route.page === 'contact' ? (
          <ContactPage />
        ) : route.page === 'material-landing' ? (
          <MaterialLandingPage materialSlug={route.materialSlug} />
        ) : route.page === 'product' ? (
          <ProductMaterialPage slug={route.slug} />
        ) : (
          <Home />
        )}
      </div>
      <Footer />
      <FloatingContactButtons />
    </div>
  );
}
