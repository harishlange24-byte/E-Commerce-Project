import { createContext } from "react";

export const CouponContext = createContext({});

function CouponProvider({ children }) {
  return <>{children}</>;
}

export default CouponProvider;
