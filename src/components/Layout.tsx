import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { TopAnnouncementBar } from './TopAnnouncementBar';
import { CampaignBanner } from './CampaignBanner';
import { CartDrawer } from './CartDrawer';
import { StickySpendBar } from './StickySpendBar';
import PageLoader from './PageLoader';

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col relative pb-16">
      <TopAnnouncementBar />
      <CampaignBanner />
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <CartDrawer />
      <StickySpendBar />
    </div>
  );
};

export default Layout;
