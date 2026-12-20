import { Outlet, useLocation } from 'react-router-dom';
import Promobar from './promobar';
import Navbar from './Navbar';
import Footer from './footer';

const MainLayout = () => {
  const { pathname } = useLocation();
  return (
    <>
      <Promobar />
      <Navbar />
      
      {/* Is Outlet ki jagah aap ke baki pages render honge */}
      {/* key={pathname}: har route change par animation dobara chalti hai */}
      <div key={pathname} className="animate-page-enter">
        <Outlet />
      </div>
      
      <Footer />
    </>
  );
};

export default MainLayout;