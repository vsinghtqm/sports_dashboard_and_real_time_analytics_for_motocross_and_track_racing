import React from "react";
import { useSelector } from "react-redux";
import { getMap } from "../constants";
import { RiErrorWarningLine } from "react-icons/ri";
const MapTable = () => {
  const { defaultActiveRider } = useSelector((state) => state.fetchData);
  const imageUrl = getMap(defaultActiveRider?.primaryRider?.location);
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-white">
      {imageUrl ? (
        <img
          src={imageUrl}
          alt="map_image"
          className="w-full object-contain h-auto max-h-[250px]"
          loading="lazy"
          onError={(error) => {
            console.log(error);
          }}
        />
      ) : (
        <>
          <RiErrorWarningLine size={100} />
          <p className="whitespace-normal">No map available</p>
        </>
      )}
    </div>
  );
};

export default MapTable;
