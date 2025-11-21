import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

// Asset Imports
import logo from "../../images/TRACKSTANCE_LOGO.svg";
import motoamericaLogo from "../../images/motoamerica_logo.svg";

// Icon Imports
import { TbDatabaseX } from "react-icons/tb";
import { MdOutlineFileDownload, MdSettings } from "react-icons/md";
import { HiTemplate } from "react-icons/hi";
import { BiLogOut } from "react-icons/bi";
import { setIsComparisonModalOpen } from "../../redux/slice/fetchData";

// Redux Actions
const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { activeRiders = [] } = useSelector((state) => state.fetchData);

  const handleCompareModalActive = () => {
    dispatch(setIsComparisonModalOpen(true));
  };

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <header className="p-4 grid grid-cols-3 items-center">
      {/* Logo Section */}
      <div className="col-span-2 flex gap-3">
        <img src={logo} alt="Site Logo" className="w-32 object-contain" />
        <img
          src={motoamericaLogo}
          alt="Moto America Logo"
          className="h-6 sm:h-10 ml-2"
        />
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3">
        {/* Clear Data */}
        <button
          className="bg-[#ffffff45] rounded-md h-[36px] w-[36px] flex justify-center items-center p-[5px] text-white"
          title="Remove Saved Data"
          onClick={() => setOpenConfirmationDialog(true)}
        >
          <TbDatabaseX />
        </button>

        {/* Compare Button */}
        {activeRiders.length > 0 && (
          <button
            className="bg-[#ffffff45] rounded-md h-[36px] w-[36px] flex justify-center items-center p-[5px]"
            onClick={handleCompareModalActive}
            title="Compare Riders"
          >
            <HiTemplate />
          </button>
        )}

        {/* Download */}
        <button
          className="bg-[#ffffff45] rounded-md h-[36px] w-[36px] flex justify-center items-center p-[5px] text-white"
          title="Download"
        >
          <MdOutlineFileDownload size={20} />
        </button>

        {/* Settings */}
        <button
          className="bg-[#ffffff45] rounded-md h-[36px] w-[36px] flex justify-center items-center p-[5px] text-white"
          onClick={() => setSettingsOpen(true)}
          title="Settings"
        >
          <MdSettings size={20} />
        </button>

        {/* Templates */}
        <button
          className="bg-[#ffffff45] rounded-md h-[36px] w-[36px] flex justify-center items-center p-[5px] text-white"
          title="Templates"
          onClick={() => console.log("Open Templates Drawer")}
        >
          <HiTemplate size={20} />
        </button>

        {/* Logout */}
        <button
          className="bg-[#ffffff45] rounded-md h-[36px] w-[36px] flex justify-center items-center p-[5px] text-white"
          title="Log Out"
          onClick={handleLogout}
        >
          <BiLogOut />
        </button>
      </div>
    </header>
  );
};

export default Header;
