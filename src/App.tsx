import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ToolsDirectoryPage } from './pages/ToolsDirectoryPage';
import { ToolDetailPage } from './pages/ToolDetailPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { CategoryDetailPage } from './pages/CategoryDetailPage';
import { SavedToolsPage } from './pages/SavedToolsPage';
import { ArticlesListPage } from './pages/ArticlesListPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { AboutFounderPage } from './pages/AboutFounderPage';
import {
  AboutPage,
  ContactPage,
  DisclaimerPage,
  PrivacyPolicyPage,
  TermsPage,
} from './pages/TrustPages';
import { NotFoundPage } from './pages/NotFoundPage';
import { PUBLISHED_TOOLS } from './data/tools';

export default function App() {
  const totalTools = PUBLISHED_TOOLS.length;

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />

          {/* All 15 Circular 3D Categories & Category Detail Pages */}
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/category/:slug" element={<CategoryDetailPage />} />

          {/* Saved / Bookmarked Tools Page */}
          <Route path="/saved" element={<SavedToolsPage />} />

          {/* Category / Directory Pages */}
          <Route
            path="/shipping-tools"
            element={
              <ToolsDirectoryPage
                defaultCategory="all"
                pageTitle="All Shipping & Logistics Tools"
                pageSubtitle={`Explore all ${totalTools} free online shipping calculators, converters, planners, checkers, and generators across 15 categories.`}
                seoTitle={`Shipping Tools – ${totalTools} Free Online Shipping Calculators | RajShippingBox`}
                seoDescription={`Access ${totalTools} free shipping and logistics calculators including domestic/international costs, sea/air/road freight, volumetric weight, CBM, pallets, containers, customs duty, and fulfillment tools.`}
                canonicalPath="/shipping-tools"
              />
            }
          />
          <Route
            path="/freight-tools"
            element={
              <ToolsDirectoryPage
                defaultCategory="freight-tools"
                pageTitle="Freight, Container & Pallet Tools"
                pageSubtitle="Calculate commercial ocean LCL/FCL, air, and road freight charges, container loading and utilization, EUR/US pallet fits, port THC, and multi-carton CBM."
                seoTitle="Freight Tools – Freight Cost, Sea/Air/Road, CBM & Container Calculators | RajShippingBox"
                seoDescription="Free freight calculators for ocean LCL, FCL, air cargo, road haulage, CBM volume, pallet load capacity, and 20ft/40ft container loading."
                canonicalPath="/freight-tools"
              />
            }
          />
          <Route
            path="/weight-calculators"
            element={
              <ToolsDirectoryPage
                defaultCategory="weight-calculators"
                pageTitle="Weight, Dimension & Volume Tools"
                pageSubtitle="Compute volumetric (DIM) weight with custom divisors, compare chargeable weight against gross weight, size shipping cartons, and convert weight & dimension units."
                seoTitle="Weight Calculators – Volumetric, Chargeable & Dimension Tools | RajShippingBox"
                seoDescription="Free shipping weight and dimension calculators for volumetric weight, chargeable weight comparison, box packaging size, and kg/lb/cm/in conversions."
                canonicalPath="/weight-calculators"
              />
            }
          />

          {/* 46 Individual Tool Pages */}
          <Route path="/tools/:slug" element={<ToolDetailPage />} />

          {/* Dedicated Shipping & Logistics Guides */}
          <Route path="/guides" element={<ArticlesListPage mode="guides" />} />
          <Route path="/guides/" element={<ArticlesListPage mode="guides" />} />
          <Route path="/guides/:slug" element={<ArticleDetailPage />} />

          {/* Legacy article route redirects for safe continuity */}
          <Route path="/articles" element={<Navigate to="/guides/" replace />} />
          <Route path="/logistics-guides" element={<Navigate to="/guides/" replace />} />
          <Route path="/articles/:slug" element={<ArticleDetailPage />} />

          {/* Dedicated About, Founder, Contact & Trust Pages */}
          <Route path="/about" element={<AboutPage />} />
          <Route path="/about/" element={<AboutPage />} />
          <Route path="/about-founder" element={<AboutFounderPage />} />
          <Route path="/about-founder/" element={<AboutFounderPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/contact/" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-and-conditions" element={<TermsPage />} />
          <Route path="/disclaimer" element={<DisclaimerPage />} />

          {/* 404 Fallback */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
