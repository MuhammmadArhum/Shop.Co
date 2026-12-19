import { Outlet } from 'react-router-dom';
import Promobar from './promobar';
import Navbar from './Navbar';
import Footer from './footer';

const MainLayout = () => {
  return (
    <>
      <Promobar />
      <Navbar />
      
      {/* Is Outlet ki jagah aap ke baki pages render honge */}
      <Outlet /> 
      
      <Footer />
    </>
  );
};

export default MainLayout;