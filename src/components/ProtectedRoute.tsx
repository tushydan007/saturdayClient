import { Navigate } from "react-router-dom";

import type { ReactNode } from "react";
import { getToken } from "@/utils/jwt";

type Props = {
  children: ReactNode;
};

const ProtectedRoute = ({ children }: Props) => {
  const token = getToken();
  return token ? children : <Navigate to="/login" />;
};

export default ProtectedRoute;
