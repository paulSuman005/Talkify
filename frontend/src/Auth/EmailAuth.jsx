import { Navigate, Outlet } from "react-router-dom";

import { getSignupStatus } from "../utils/signupHelper";

const EmailAuth = () => {
  const {email} = getSignupStatus();
  return email ? <Outlet /> : <Navigate to="/signup" replace />;
};

export default EmailAuth;
