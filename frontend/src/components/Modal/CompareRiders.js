import React from "react";
import Overlay from "../Overlay";
import Dropdown from "../Dropdown";
import { useDispatch, useSelector } from "react-redux";
import {
  cascadeUpdate,
  setActiveRiders,
  setDefaultActiveRider,
  setIsModalLoading,
  setIsComparisonModalOpen,
  setIsLoading,
} from "../../redux/slice/fetchData";
import stringHelper from "../../helpers/string";

const CompareRiders = ({
  openDropdown,
  setOpenDropdown,
  setOpenSeason,
  openSeason,
  openTrack,
  setOpenTrack,
}) => {
  const dispatch = useDispatch();
  const {
    isComparisonModalOpen,
    activeRiders,
    defaultActiveRider,
    selectedCategory,
    riderList,
    comparisonRaceList,
    isModalLoading,
    comparisonEventList,
    comparisonTrackList,
  } = useSelector((state) => state?.fetchData);

  const handleSetOpen = (e) => {
    dispatch(setIsComparisonModalOpen(e));
  };
  const handleSelectRider = async (e) => {
    dispatch(setIsModalLoading(true));

    const updatedRider = {
      ...defaultActiveRider,
      comparisonRider: e,
    };

    const updatedActiveRiders = activeRiders.map((rider) => {
      if (
        rider.primaryRider.id === updatedRider.primaryRider.id &&
        rider.category.id === updatedRider.category.id
      ) {
        return updatedRider;
      }
      return rider;
    });

    dispatch(setDefaultActiveRider(updatedRider));
    dispatch(setActiveRiders(updatedActiveRiders));
    dispatch(cascadeUpdate({ fromLevel: "rider" }));
  };

  const handleSelectEvent = async (event) => {
    setOpenSeason(false);
    const updatedRider = {
      ...defaultActiveRider,
      comparisonRider: {
        ...defaultActiveRider.comparisonRider,
        event,
      },
    };
    const updatedActiveRiders = activeRiders.map((item) => {
      if (item?.default) {
        return updatedRider;
      }
      return item;
    });
    dispatch(setDefaultActiveRider(updatedRider));
    dispatch(setActiveRiders(updatedActiveRiders));
    dispatch(cascadeUpdate({ fromLevel: "event" }));
  };

  const handleSelectTrack = async (track) => {
    setOpenTrack(false);
    const { location } = track;
    const updatedRider = {
      ...defaultActiveRider,
      comparisonRider: {
        ...defaultActiveRider.comparisonRider,
        location,
      },
    };
    const updatedActiveRiders = activeRiders.map((item) => {
      if (item?.default) {
        return updatedRider;
      }
      return item;
    });

    dispatch(setDefaultActiveRider(updatedRider));
    dispatch(setActiveRiders(updatedActiveRiders));
    dispatch(cascadeUpdate({ fromLevel: "location" }));
  };

  const getRaceName = (id) => {
    if (!id || !comparisonRaceList?.length) return "Select Race";

    const matchedItem = comparisonRaceList.find(
      (item) => String(item.id) === String(id)
    );

    return matchedItem
      ? `${matchedItem.location} ${matchedItem.name} (${stringHelper.formatTime(
          stringHelper.safeParseFloat(matchedItem.best_lap)
        )})`
      : "Select Race";
  };

  const handleRace = async (race) => {
    const updatedRider = {
      ...defaultActiveRider,
      comparisonRider: {
        ...defaultActiveRider.comparisonRider,
        race: race.value || {},
      },
    };
    const updatedActiveRiders = activeRiders.map((item) => {
      if (item?.default) {
        return updatedRider;
      }
      return item;
    });

    dispatch(setDefaultActiveRider(updatedRider));
    dispatch(setActiveRiders(updatedActiveRiders));
  };

  const handleCompare = async () => {
    dispatch(setIsLoading(true));
    const updatedRider = {
      ...defaultActiveRider,
      showComparison: true,
    };

    const updatedActiveRiders = activeRiders.map((rider) => {
      if (rider.default) {
        return updatedRider;
      }
      return rider;
    });

    // await fetchSummaryFunction({
    //   dispatch,
    //   rider: defaultActiveRider.comparisonRider,
    //   token,
    //   storeIn: "comparisonLapSummary",
    // });
    // await fetchLapsFunction({
    //   dispatch,
    //   token,
    //   rider: defaultActiveRider.comparisonRider,
    //   storeIn: "comparisonLaps",
    // });

    dispatch(setDefaultActiveRider(updatedRider));
    dispatch(setActiveRiders(updatedActiveRiders));
    dispatch(setIsLoading(false));
    dispatch(setIsComparisonModalOpen(false));
  };

  const handleRemoveComparison = async () => {
    const updatedRider = {
      ...defaultActiveRider,
      comparisonRider: null,
      showComparison: false,
    };
    const updatedActiveRiders = activeRiders.map((rider) => {
      if (rider.default) {
        return updatedRider;
      }
      return rider;
    });
    dispatch(setDefaultActiveRider(updatedRider));
    dispatch(setActiveRiders(updatedActiveRiders));
  };

  return (
    <Overlay
      open={isComparisonModalOpen || false}
      setOpen={(e) => {
        handleSetOpen(e);
        if (!e) {
          if (openSeason) setOpenSeason(false);
          if (openTrack) setOpenTrack(false);
          if (openDropdown) setOpenDropdown(false);
        }
      }}
      className="md:p-6 bg-[#3C3C3C] relative text-white"
      isLoading={isModalLoading}
    >
      <div>
        <p className="text-xl font-bold text-center mb-4">Compare Riders</p>
        <div className="w-full flex flex-col gap-2 text-white">
          <p>Rider - {defaultActiveRider?.primaryRider?.name}</p>
          <div className="flex flex-col gap-3 text white w-full mb-4">
            <div className="w-full flex gap-3">
              <p className="w-1/2 bg-[#505050] text-left px-4 py-2 rounded-md text-white truncate">
                {defaultActiveRider?.category?.name}
              </p>
              <p
                className="w-1/2 bg-[#505050] text-left px-4 py-2 rounded-md text-white truncate"
                title={defaultActiveRider?.primaryRider?.event?.event}
              >
                {defaultActiveRider?.primaryRider?.event?.year} -{" "}
                {defaultActiveRider?.primaryRider?.event?.event}
              </p>
            </div>
            <div className="w-full flex gap-3">
              <p
                className="w-1/2 bg-[#505050] text-left px-4 py-2 rounded-md text-white truncate"
                title={defaultActiveRider?.primaryRider?.location}
              >
                {defaultActiveRider?.primaryRider?.location}
              </p>
              <p
                className="w-1/2 bg-[#505050] text-left px-4 py-2 rounded-md text-white truncate"
                title={
                  defaultActiveRider?.primaryRider?.location +
                  " " +
                  defaultActiveRider?.primaryRider?.race?.name
                }
              >
                {defaultActiveRider?.primaryRider?.location}{" "}
                {defaultActiveRider?.primaryRider?.race?.name}
                &nbsp;
                <span className="text-sm text-white/80">
                  {stringHelper.formatTime(
                    stringHelper.safeParseFloat(
                      defaultActiveRider?.primaryRider?.race?.best_lap
                    )
                  )}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <p>Select Other Rider</p>
        <div className="w-full flex gap-3 text-white flex-col">
          <div className="w-full flex gap-3">
            <p className="w-1/2 bg-[#505050] text-left px-4 py-2 rounded-md text-white truncate">
              {defaultActiveRider?.category?.name}
            </p>
            <Dropdown
              className="py-0 w-1/2"
              optionsWrapperClassName="right-0"
              label="Select Rider"
              items={riderList}
              selectedValue={defaultActiveRider?.comparisonRider?.name}
              onSelect={handleSelectRider}
              dropdownKey="rider2"
              openDropdown={openDropdown}
              setOpenDropdown={() => {
                if (openSeason) setOpenSeason(false);
                if (openTrack) setOpenTrack(false);
                setOpenDropdown(openDropdown === "rider2" ? null : "rider2");
              }}
              selectedData={[defaultActiveRider?.comparisonRider]}
              selectedCategory={selectedCategory}
              disabled={!selectedCategory?.sort_name}
            />
          </div>
          <div className="w-full flex gap-3">
            {defaultActiveRider?.comparisonRider?.name?.length > 0 && (
              <div className="w-1/3">
                <button
                  onClick={() => {
                    setOpenSeason(!openSeason);
                    if (openTrack) setOpenTrack(false);
                    if (openDropdown) setOpenDropdown(false);
                  }}
                  className={`w-full relative flex bg-[#505050] text-left ps-4 pe-6 py-2 rounded-md text-white ${
                    openSeason ? "active-drop" : ""
                  } `}
                  title={
                    defaultActiveRider?.comparisonRider?.event?.event
                      ? defaultActiveRider?.comparisonRider?.event?.year +
                        " - " +
                        defaultActiveRider?.comparisonRider?.event?.event
                      : "Event Session"
                  }
                >
                  <span className="truncate flex-1">
                    {defaultActiveRider?.comparisonRider?.event?.event
                      ? defaultActiveRider?.comparisonRider?.event?.year +
                        " - " +
                        defaultActiveRider?.comparisonRider?.event?.event
                      : "Event Session"}
                  </span>
                  <span className="absolute top-2 right-2">▾</span>
                </button>
                {openSeason && (
                  <ul className="fixed z-10 w-fit mt-1 bg-[#494949] text-[#fff] text-[16px] rounded-md max-h-[250px] overflow-auto shadow">
                    {comparisonEventList.map((event, i) => (
                      <li
                        key={i}
                        onClick={() => handleSelectEvent(event)}
                        className="px-10 py-2 hover:bg-[#5A5858] cursor-pointer"
                      >
                        {event?.year}
                        {" - "}
                        {event?.event}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
            {defaultActiveRider?.comparisonRider?.name?.length > 0 &&
              defaultActiveRider?.comparisonRider?.event?.event?.length > 0 && (
                <div className="relative w-1/3">
                  <button
                    onClick={() => {
                      setOpenTrack(!openTrack);
                      if (openSeason) setOpenSeason(false);
                      if (openDropdown) setOpenDropdown(false);
                    }}
                    className={`w-full relative flex bg-[#505050] text-left ps-4 pe-6 py-2 rounded-md text-white ${
                      openTrack ? "active-drop" : ""
                    } `}
                    title={
                      defaultActiveRider?.comparisonRider.location ??
                      "Track Name"
                    }
                  >
                    <span className="truncate flex-1">
                      {defaultActiveRider?.comparisonRider.location ??
                        "Track Name"}
                    </span>
                    <span className="absolute top-2 right-2">▾</span>
                  </button>
                  {openTrack && (
                    <ul className="fixed z-10 w-fit  mt-1 bg-[#494949] text-[#fff]  rounded-md max-h-60 overflow-y-auto shadow">
                      {comparisonTrackList.map((track, i) => (
                        <li
                          key={i}
                          onClick={() => {
                            handleSelectTrack(track);
                          }}
                          className="px-10 py-2 hover:bg-[#5A5858] cursor-pointer"
                        >
                          {track?.location}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            {defaultActiveRider?.comparisonRider?.name?.length > 0 &&
              defaultActiveRider?.comparisonRider?.location?.length > 0 && (
                <Dropdown
                  className="w-1/3 py-0"
                  label="Select Race"
                  items={comparisonRaceList?.map((e) => ({
                    label: `${e.location} ${e.name} (${stringHelper.formatTime(
                      stringHelper.safeParseFloat(e?.best_lap)
                    )})`,
                    value: e,
                  }))}
                  selectedValue={
                    defaultActiveRider?.comparisonRider?.race?.id &&
                    comparisonRaceList?.length
                      ? getRaceName(
                          defaultActiveRider?.comparisonRider?.race?.id
                        )
                      : "Select Race"
                  }
                  onSelect={handleRace}
                  dropdownKey="AllRace"
                  openDropdown={openDropdown}
                  setOpenDropdown={() => {
                    if (openSeason) setOpenSeason(false);
                    if (openTrack) setOpenTrack(false);
                    setOpenDropdown(
                      openDropdown === "AllRace" ? null : "AllRace"
                    );
                  }}
                />
              )}
          </div>
        </div>
      </div>
      <div className="mt-4 flex justify-center items-center gap-3">
        <button
          type="button"
          className="mb-3 inline-flex w-[150px] justify-center rounded-lg bg-[#29C4FC] disabled:bg-[#4E4D4D]/50 disabled:cursor-not-allowed py-2 sm:px-3 sm:py-2 text-lg sm:text-sm font-semibold text-neutral-100 shadow-sm hover:bg-blue-500"
          onClick={() => handleCompare()}
          disabled={
            !defaultActiveRider?.comparisonRider ||
            !defaultActiveRider?.comparisonRider?.name ||
            !defaultActiveRider?.comparisonRider?.event?.event ||
            !defaultActiveRider?.comparisonRider?.location ||
            !defaultActiveRider?.comparisonRider?.race?.id
          }
        >
          Compare
        </button>
        <button
          type="button"
          className="mb-3 inline-flex w-[150px] justify-center disabled:bg-[#4E4D4D]/50 disabled:cursor-not-allowed rounded-lg bg-[#4E4D4D] py-2 sm:px-3 sm:py-2 text-lg sm:text-sm font-semibold text-neutral-100 shadow-sm hover:bg-red-500/90"
          onClick={() => handleRemoveComparison()}
          disabled={!defaultActiveRider?.comparisonRider}
        >
          Remove
        </button>
      </div>
    </Overlay>
  );
};

export default CompareRiders;
