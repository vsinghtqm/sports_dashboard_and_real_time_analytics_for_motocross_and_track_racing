import React from "react";
import LiveTiming from "../../components/LiveTiming";
import { useSelector } from "react-redux";

const Dashboard = () => {
  const { authenticated } = useSelector((state) => state.auth);
  return authenticated ? <LiveTiming /> : <></>;
};

export default Dashboard;
