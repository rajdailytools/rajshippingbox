import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ToolsDirectoryPage } from './pages/ToolsDirectoryPage';
import { ToolDetailPage } from './pages/ToolDetailPage';
import { ArticlesListPage } from './pages/ArticlesListPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import {
  AboutPage,
  ContactPage,
  DisclaimerPage,
  PrivacyPolicyPage,
  TermsPage,
} from './pages/TrustPages';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />

          {/* Category / Directory Pages */}
          <Route
            path="/shipping-tools"
            element={
              <ToolsDirectoryPage
                defaultCategory="all"
                pageTitle="All Shipping & Logistics Tools"
                pageSubtitle="Explore all 18 free online shipping calculators for domestic & international costs, freight rates, volumetric weight, CBM, container fit, customs duty, labels, and tracking."
                seoTitle="Shipping Tools – 18 Free Online Shipping Calculators | RajShippingBox"
                seoDescription="Access 18 free shipping and logistics calculators including shipping cost, volumetric weight, CBM, container loading, customs duty, and delivery estimators."
                canonicalPath="/shipping-tools"
              />
            }
          />
          <Route
            path="/freight-tools"
            element={
              <ToolsDirectoryPage
                defaultCategory="freight-tools"
                pageTitle="Freight & Container Calculators"
                pageSubtitle="Calculate commercial ocean LCL/FCL and air freight charges, container loading counts for 20ft/40ft units, and multi-carton Cubic Metres (CBM)."
                seoTitle="Freight Tools – Freight Cost, CBM & Container Calculators | RajShippingBox"
                seoDescription="Free freight calculators for ocean LCL, FCL, air cargo, CBM volume, and 20ft/40ft container loading capacity."
                canonicalPath="/freight-tools"
              />
            }
          />
          <Route
            path="/weight-calculators"
            element={
              <ToolsDirectoryPage
                defaultCategory="weight-calculators"
                pageTitle="Weight & Volume Calculators"
                pageSubtitle="Compute volumetric (DIM) weight with custom divisors, compare chargeable weight against gross weight, size shipping cartons, and convert cargo weight units."
                seoTitle="Weight Calculators – Volumetric, Chargeable & Cargo Weight | RajShippingBox"
                seoDescription="Free shipping weight calculators for volumetric weight, chargeable weight comparison, box packaging size, and kg/lb/tonne conversion."
                canonicalPath="/weight-calculators"
              />
            }
          />

          {/* 18 Individual Tool Pages */}
          <Route path="/tools/:slug" element={<ToolDetailPage />} />

          {/* 30 SEO Articles & Logistics Guides */}
          <Route path="/articles" element={<ArticlesListPage mode="articles" />} />
          <Route path="/logistics-guides" element={<ArticlesListPage mode="guides" />} />
          <Route path="/articles/:slug" element={<ArticleDetailPage />} />

          {/* Trust & Information Pages */}
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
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
