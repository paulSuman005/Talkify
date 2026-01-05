import './App.css'

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Route, Routes, useNavigate } from 'react-router-dom';

import EmailAuth from './Auth/EmailAuth';
import ProfileAuth from './Auth/ProfileAuth';
import RequireAuth from './Auth/RequireAuth';
import ChatLayout from './Layout/ChatLayout';
import SignupLayout from './Layout/SignupLayout';
import AboutUs from './Pages/AboutUsPage';
import CompleteProfile from './Pages/CompleteProfile';
import ContactUsPage from './Pages/contactUsPage';
import DeveloperPage from './Pages/DeveloperPage';
import VerifyEmail from './Pages/EmailVerify';
import FeaturePage from './Pages/FeaturePage';
import ForgotPassword from './Pages/ForgotPassword';
import HelpPage from './Pages/HelpPage';
import LoginPage from './Pages/LoginPage';
import NotFound from './Pages/NotFoundPage';
import ProfilePage from './Pages/ProfilePage';
import ResetPassword from './Pages/ResetPassword';
import SignupPage from './Pages/SignupPage';
import TalkifyLoader from './Pages/TakifyLoader';
import TalkifyLanding from './Pages/TalkifyLanding';
import { fetchContacts } from './Redux/Slices/contactSlice';

function App() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.data);
  // const error = useSelector((state) => state.contacts.error);
  const navigate = useNavigate();

  const fechingContacts = async () => {
    const result = await dispatch(fetchContacts());
    console.log("result need log in : ",result.payload);
    if(result.payload === "Unauthenticated, please login again"){
      navigate("/login");
    }
  }

  useEffect(() => {
    if(!user || !user._id ) return;
      fechingContacts();
  },[user])

  // useEffect(() => {
  //   if(error === "Unauthenticated, please login again"){
  //     navigate("/login");
  //   }
  // },[error, navigate]);

  return (
    <>
      <Routes>
        <Route path='/' element={<TalkifyLanding />} />

        <Route path="/signup" element={<SignupLayout />}>
          <Route index element={<SignupPage />} />
          <Route element={<EmailAuth />}>
            <Route path="verify-email" element={<VerifyEmail />} />
          </Route>
          <Route element={<ProfileAuth />}>
            <Route path="complete-profile" element={<CompleteProfile />} />
          </Route>
        </Route>

        <Route element={<RequireAuth />}>
          <Route path="/chat" element={<ChatLayout />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>

        <Route path='/login' element={<LoginPage />} />
        <Route path='/forgot-password' element={<ForgotPassword />} />
        <Route path='/reset-password' element={<ResetPassword />} />
        <Route path='/about' element={<AboutUs />} />
        <Route path='/features' element={<FeaturePage />} />
        <Route path='/contact' element={<ContactUsPage />} />
        <Route path='/help' element={<HelpPage />} />
        <Route path='/developers' element={<DeveloperPage />} />
        <Route path='/loader' element={<TalkifyLoader />} />
        <Route path='*' element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
