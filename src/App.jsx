import './App.css'
import { Body } from './Components/Body.jsx';
import Brands from "./Components/brands.jsx";
import NewArrival from "./Components/NewArrival.jsx";
import Topselling from "./Components/TopSelling.jsx";
import BrowserCn from "./Components/BrowserContainer.jsx";
import Feedback from "./Components/OurHappyCustomer.jsx";
import Cart from './Components/Cart.jsx';
import Login from "./Components/Login.jsx";
import Register from "./Components/Registration.jsx";
import ProductDetail from './Components/ProductDetailPage.jsx';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from './Components/MainLayout.jsx';
import ProductPage from './Components/ProductPage.jsx';
import ForgotPassword from './Components/ForgotPassword.jsx';
import VerifyOtp from './Components/VerifyOtp.jsx';
import ResetPassword from './Components/ResetPassword.jsx';
import ProfilePage from './Components/Profile.jsx';
import ChatPage from './Components/ChatPage.jsx';
import AdminChatPage from './Components/AdminChatPage.jsx';
import AiChatPage from './Components/AiChatPage.jsx';
import AdminProducts from './Components/AdminProducts.jsx';

function Homepage(){
  return(
    <>
   
   <Body/>
  <Brands/>
  <NewArrival/>
  <Topselling/>
  <BrowserCn/>
  <Feedback/>

  </>
  );
}


function App() {
return(
  <>
  <BrowserRouter>
  
   <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Homepage />} />
          <Route path="/Cart" element={<Cart />} />
          <Route path="/Products/:id" element={<ProductPage/>}></Route>

        </Route>
        <Route path="/Profile" element={<ProfilePage/>} />
         <Route path="/chat" element={<ChatPage/>} />
         <Route path="/admin/chat" element={<AdminChatPage/>} />
         <Route path="/admin/products" element={<AdminProducts/>} />
        <Route path="/reset-password" element={<ResetPassword />} />
       <Route path="/verify-otp" element={<VerifyOtp />} />
       <Route path="/ForgotPassword" element={<ForgotPassword/>}/> 
       <Route path="/Login" element={<Login/>}/>
       <Route path="/Register" element={<Register/>}/>
       <Route path="/AiChatPage" element={<AiChatPage/>}/>
   </Routes>
    
   </BrowserRouter>
  </>
);
 
}

export default App