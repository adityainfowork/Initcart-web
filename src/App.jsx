import { Routes, Route } from 'react-router-dom';
import './App.css';

// Layouts
import EcomLayout from './EcomLayout.jsx';
import ServiceLayout from './ServiceLayout.jsx';

// Pages
import VendorList from './pages/VendorList.jsx';
import Login from './pages/Login.jsx';
import VendorRegistration from './pages/VendorRegistration.jsx';
import DealOfTheDay from './pages/DealOfTheDayList.jsx';
import CategoryList from './pages/CategoryList.jsx';
import FlashDealList from './pages/FlashDealList.jsx';
import BrandList from './pages/BrandList.jsx';
import ProductDetailPage from './pages/ProductDetail.jsx';
import ServiceHome from './Services/ServiceHome.jsx';
import RealEstate from './Services/RealEstate.jsx';
import Services from './Services/ServiceCommon.jsx';
import RealEstateHome from './Services/RealEstateHome.jsx';
import ServiceList from './Services/ServiceListCommon.jsx';
import CartPage from './pages/CartPage.jsx';
import CheckoutPage from './pages/CheckoutPage.jsx';
import GymHome from './Services/GymHome.jsx';
import HairSaloonHome from './Services/SaloonHome.jsx';
import TravelAgencyHome from './Services/TravelAgencyHome.jsx';
import FinanceHome from './Services/FinanceHome.jsx';
import TechIndustryHome from './Services/TechIndustryHome.jsx';
import HospitalityHome from './Services/HotelHome.jsx';
import HealthcareHome from './Services/HealthcareHome.jsx';
import EducationHome from './Services/EducationHome.jsx';
import ProfessionalHome from './Services/ProfessionalHome.jsx';
import WorkPlaceHome from './Services/WorkPlaceHome.jsx';
import Home from './pages/home.jsx';
import Offer from './pages/Offer.jsx';
import ProductListPage from './pages/Productlist.jsx';
import SellerListPage from './pages/SellerList.jsx';
import ServiceListLayout from './Services/ServiceFlashdealList.jsx';

function App() {
  return (
    <Routes>
      {/* E-commerce pages */}
      <Route element={<EcomLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/vendorlist" element={<VendorList />} />
        <Route path="/dealoftheday-list" element={<DealOfTheDay />} />
        <Route path="/categorylist" element={<CategoryList />} />
        <Route path="/flashdeallist" element={<FlashDealList />} />
        <Route path="/productlist" element={<ProductListPage />} />
                <Route path="/sellerlist" element={<SellerListPage />} />

        <Route path="/brandlist" element={<BrandList />} />
        <Route path="/productdetail" element={<ProductDetailPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/vendor-registration" element={<VendorRegistration />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/offer" element={<Offer />} />


      </Route>

      {/* Service pages */}
      <Route element={<ServiceLayout />}>
        <Route path="/servicehome" element={<ServiceHome />} />
        <Route path="/serviceflashdeal" element={<ServiceListLayout />} />

        <Route path="/servicelist" element={<ServiceList />} />
        <Route path="/servicedetail" element={<Services />} />
        <Route path="/realestate" element={<RealEstate />} />
        <Route path="/realestatehome" element={<RealEstateHome />} />
        <Route path="/gymhome" element={<GymHome />} />
        <Route path="/saloonhome" element={<HairSaloonHome />} />
        <Route path="/travelhome" element={<TravelAgencyHome />} />
        <Route path="/financehome" element={<FinanceHome />} />
        <Route path="/financehome" element={<FinanceHome />} />
        <Route path="/techindustryhome" element={<TechIndustryHome />} />
        <Route path="/hotelhome" element={<HospitalityHome />} />
        <Route path="/helthcarehome" element={<HealthcareHome />} />
        <Route path="/educationhome" element={<EducationHome />} />
        <Route path="/professionalhome" element={<ProfessionalHome />} />
        <Route path="/workplacehome" element={<WorkPlaceHome />} />

      </Route>
    </Routes>
  );
}

export default App;
