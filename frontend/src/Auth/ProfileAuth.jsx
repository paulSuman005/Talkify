import { Navigate, Outlet } from "react-router-dom";

import { getSignupStatus } from "../utils/signupHelper";

const ProfileAuth = () => {
  const {email, isEmailVerified} = getSignupStatus();

  return email && isEmailVerified ? <Outlet /> : <Navigate to="/signup/verify-email" replace />;
};

export default ProfileAuth;
