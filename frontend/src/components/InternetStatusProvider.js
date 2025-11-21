import { memo } from "react";
import useInternetStatus from "../hooks/useInternetStatus";

const InternetStatusProvider = () => {
  useInternetStatus();
  return null;
};

export default memo(InternetStatusProvider);