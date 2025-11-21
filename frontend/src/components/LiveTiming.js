import React, { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import Table from "./Table";
import MapTable from "./MapTable";
import CompareTable from "./CompareTable";
import Loader from "./Loaders/Loader3.js";
import {
  setActiveRiders,
  setActiveRidersCount,
  setDefaultActiveRider,
  setIsComparisonModalOpen,
  fetchRacerDataAnalysis,
  setIsLoading,
  setComparisonLapSummary,
  setLaps,
  setLapSummary,
  setComparisonLaps,
} from "../redux/slice/fetchData";
import CompareRiders from "./Modal/CompareRiders";
import { lapSummaryTableCols, SERVICE_WORKER_FILE_NAME } from "../constants";
import { showToast } from "../utils/showToast";
import {
  fetchLapsFunction,
  fetchSummaryFunction,
} from "../utils/helperFunction";
import Header from "./Layout/Header.js";

const LiveTiming = () => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const {
    categoryList,
    defaultActiveRider,
    lapSummary,
    comparisonLapSummary,
    isComparisonTableActive,
    isLoading,
  } = useSelector((state) => state?.fetchData);

  const dispatch = useDispatch();
  const containerRef = useRef(null);
  const [leftWidth, setLeftWidth] = useState(986); // %
  const isDragging = useRef(false);
  const [isMapActive, setIsMapActive] = useState(true);
  const [isCompareActive, setIsCompareActive] = useState(false);
  const [openSeason, setOpenSeason] = useState(false);
  const [openTrack, setOpenTrack] = useState(false);

  useEffect(() => {
    const isReload =
      window.performance?.getEntriesByType("navigation")?.[0]?.type ===
      "reload";

    if (isReload) {
      dispatch(setIsComparisonModalOpen(false));
      dispatch(setIsLoading(false));
    }
  }, []);

  useEffect(() => {
    if (!isOnline) {
      console.warn("You're offline. Skipping API call.");
      return;
    }
    if (!defaultActiveRider?.primaryRider?.race?.id || !authenticated) return;
    const fetchParams = {
      dispatch,
      rider: defaultActiveRider,
      riderType: "primaryRider",
      token,
      storeIn: "lapSummary",
    };

    fetchSummaryFunction(fetchParams);
  }, [defaultActiveRider?.primaryRider?.race?.id, authenticated, isOnline]);

  useEffect(() => {
    if (!isOnline) {
      console.warn("You're offline. Skipping API call.");
      return;
    }
    if (!defaultActiveRider?.comparisonRider?.race?.id || !authenticated)
      return;
    const fetchParams = {
      dispatch,
      rider: defaultActiveRider,
      riderType: "comparisonRider",
      token,
      storeIn: "comparisonLapSummary",
    };

    fetchSummaryFunction(fetchParams);
  }, [defaultActiveRider?.comparisonRider?.race?.id, authenticated, isOnline]);

  useEffect(() => {
    if (!isOnline) {
      console.warn("You're offline. Skipping API call.");
      return;
    }
    if (!defaultActiveRider?.primaryRider?.race?.id || !authenticated) return;

    const fetchParams = {
      dispatch,
      rider: defaultActiveRider.primaryRider,
      token,
      storeIn: "laps",
    };

    fetchLapsFunction(fetchParams);
  }, [defaultActiveRider?.primaryRider?.race?.id, authenticated, isOnline]);

  useEffect(() => {
    if (!isOnline) {
      console.warn("You're offline. Skipping API call.");
      return;
    }
    if (!defaultActiveRider?.comparisonRider?.race?.id || !authenticated)
      return;

    const fetchParams = {
      dispatch,
      rider: defaultActiveRider.comparisonRider,
      token,
      storeIn: "comparisonLaps",
    };

    fetchLapsFunction(fetchParams);
  }, [defaultActiveRider?.comparisonRider?.race?.id, authenticated, isOnline]);

  const handleMapActive = () => {
    setIsCompareActive(false);
    setIsMapActive(true);
  };
  const handleCompareActive = () => {
    if (defaultActiveRider?.comparisonRider?.race?.id) {
      setIsCompareActive(true);
      setIsMapActive(false);
    } else {
      showToast("Please select a valid rider and race to compare", "error");
    }
  };

  const startDrag = () => {
    isDragging.current = true;
  };

  const stopDrag = () => {
    isDragging.current = false;
  };

  const handleDrag = (e) => {
    if (!isDragging.current || !containerRef.current) return;

    const containerWidth = containerRef.current.offsetWidth;
    const minLeft = 300;
    const minRight = 500;

    const newLeftWidth = e.clientX;

    // Check: does the new left width leave enough room for the right panel?
    if (newLeftWidth >= minLeft && newLeftWidth <= containerWidth - minRight) {
      setLeftWidth(newLeftWidth);
    }
  };

  const newHighlightRowRules = (rider, type) => {
    if (type === "defaultActiveRider") {
      return [
        {
          Accessor: "name",
          Value: rider?.name,
          colorCode1: "bg-light-green",
          colorCode2: "#394d11",
        },
      ];
    } else {
      return [
        {
          Accessor: "name",
          Value: rider?.name,
          colorCode1: "bg-light-pink",
          colorCode2: "#394d11",
        },
      ];
    }
  };

  const getCategoryName = (code) => {
    if (!code) return "Select Category";
    const matchedItem = categoryList?.find((item) => item.sort_name === code);
    const name = matchedItem ? matchedItem.name : "Select Category";
    return name;
  };

  const fetchRacerAnalysisDataFunction = async () => {
    dispatch(
      fetchRacerDataAnalysis({
        race1_id: defaultActiveRider?.primaryRider?.race?.id,
        racer1_id: defaultActiveRider?.primaryRider?.id,
        race2_id: defaultActiveRider?.comparisonRider?.race?.id,
        racer2_id: defaultActiveRider?.comparisonRider?.id,
        jwt: token,
      })
    );
  };

  useEffect(() => {
    if (
      defaultActiveRider?.primaryRider?.race?.id &&
      defaultActiveRider?.comparisonRider?.race?.id
    ) {
      fetchRacerAnalysisDataFunction();
    }
  }, [
    defaultActiveRider?.primaryRider?.race?.id,
    defaultActiveRider?.comparisonRider?.race?.id,
  ]);

  const handleStorageClear = async () => {
    try {
      setOpenConfirmationDialog(false);
      const clearStoragePromises = [
        // Clear localStorage
        localStorage.clear(),

        // Clear sessionStorage
        sessionStorage.clear(),

        // Clear IndexedDB
        window.indexedDB?.databases?.().then((dbs) => {
          return Promise.all(
            dbs?.map((db) => window.indexedDB.deleteDatabase(db.name))
          );
        }),

        // Clear specific PWA cache
        caches.has("lapLogicV1").then((exists) => {
          if (exists) {
            return caches.delete("lapLogicV1");
          }
          return Promise.resolve();
        }),

        // Clear all other caches
        caches.keys().then((names) => {
          return Promise.all(
            names.map((name) => {
              if (name !== "lapLogicV1") {
                return caches.delete(name);
              }
              return Promise.resolve();
            })
          );
        }),
      ];

      // Wait for all storage clearing operations to complete
      await Promise.all(clearStoragePromises);

      // Reset Redux state
      dispatch(setDefaultActiveRider(null));
      dispatch(setActiveRiders([]));
      dispatch(setActiveRidersCount(0));
      dispatch(setLapSummary([]));
      dispatch(setLaps([]));
      dispatch(setComparisonLapSummary([]));
      dispatch(setComparisonLaps([]));

      // Unregister service worker
      if ("serviceWorker" in navigator) {
        const registrations = await navigator.serviceWorker.getRegistrations();
        await Promise.all(
          registrations.map(async (registration) => {
            if (
              registration.active?.scriptURL.includes(SERVICE_WORKER_FILE_NAME)
            ) {
              await registration.unregister();
            }
          })
        );
      }

      showToast("Storage and cache cleared successfully", "success");

      // Reload the page to ensure clean state
      window.location.reload();
    } catch (error) {
      console.error("Error clearing storage:", error);
      showToast("Failed to clear storage completely", "error");
    }
  };

  return (
    <div className="App text-2xl bg-blackish">
      <Header />
      <main className="p-4 min-h-screen relative">
        {isLoading && (
          <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm transition-all duration-300 ease-in-out z-[100] flex items-center justify-center rounded-lg">
            <Loader />
          </div>
        )}
        <div
          //  style={{ backgroundImage: `url(${backgroundImage})` }}
          className="absolute inset-0 bg-cover bg-center blur-md"
        ></div>

        <div className="relative z-10 flex flex-col">
          <div className="flex justify-center items-center mt-3 mb-4 text-white">
            <span className="text-2xl font-semibold text-center whitespace-normal">
              <span>Session Timing</span>
              <br />
              {[
                defaultActiveRider?.category?.sort_name,
                defaultActiveRider?.primaryRider?.event?.event,
                defaultActiveRider?.primaryRider?.location,
              ]
                .filter(Boolean) // removes undefined/null/empty
                .join(" - ")}
            </span>
          </div>

          <CompareRiders
            openDropdown={openDropdown}
            setOpenDropdown={setOpenDropdown}
            openSeason={openSeason}
            setOpenSeason={setOpenSeason}
            getCategoryName={getCategoryName}
            openTrack={openTrack}
            setOpenTrack={setOpenTrack}
          />
          <div
            ref={containerRef}
            onMouseMove={handleDrag}
            onMouseUp={stopDrag}
            onMouseLeave={stopDrag}
            className="flex w-full  overflow-hidden rounded-lg mb-3  mt-10   "
          >
            {/* Left Table */}
            <div
              style={{
                width: `${isComparisonTableActive ? "100%" : `${leftWidth}px`}`,
              }}
              className="bg-[#5050508c] rounded-l-2xl  p-4 overflow-auto"
            >
              <div className="flex w-full mt-4">
                <div
                  className={`overflow-auto ${
                    isComparisonTableActive ? "w-1/2" : "w-full"
                  }`}
                >
                  <Table
                    data={lapSummary.slice(0, tableRows)}
                    columns={lapSummaryTableCols}
                    highlightRowRules={newHighlightRowRules(
                      defaultActiveRider?.primaryRider,
                      "defaultActiveRider"
                    )}
                  />
                </div>

                {isComparisonTableActive && (
                  <div className="overflow-auto w-1/2 ms-4">
                    <Table
                      data={comparisonLapSummary.slice(0, tableRows)}
                      columns={lapSummaryTableCols}
                      highlightRowRules={newHighlightRowRules(
                        defaultActiveRider?.comparisonRider,
                        "comparisonRider"
                      )}
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Drag Handle */}
            {!isComparisonTableActive && (
              <>
                <div
                  onMouseDown={startDrag}
                  className="w-1 cursor-col-resize bg-[#505050] hover:bg-blue-400 after:text-red-500  after:h-[30px] after:w-[6px] after:bg-[#505050] after:content-[''] after:top-[50%] relative after:absolute after:-left-[1px] after:border-2 after:border-dotted  after:border-[#7E7E7E]"
                ></div>

                {/* Right Panel */}
                <div className="flex-1 bg-[#5050508c] rounded-r-2xl p-4 overflow-auto flex flex-col">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-white text-lg mb-4">
                    <div>
                      <button
                        onClick={handleMapActive}
                        className={`px-3 py-2 rounded text-xs text-white border-2 transition-colors ${
                          isMapActive
                            ? "bg-[#2F3C41] border-[#29C4FC]"
                            : "bg-[#262626] border-transparent"
                        } hover:bg-[#2F3C41]`}
                      >
                        Map
                      </button>
                    </div>
                    <div className="text-left sm:text-right">
                      <button className="bg-[#262626] hover:bg-[#2F3C41] px-3 py-2 rounded text-white text-xs border-2 border-transparent">
                        Result
                      </button>
                      <button
                        onClick={handleCompareActive}
                        className={`ml-3 px-3 py-2 rounded text-xs text-white border-2 transition-colors ${
                          isCompareActive
                            ? "bg-[#2F3C41] border-[#29C4FC]"
                            : "bg-[#262626] border-transparent"
                        } hover:bg-[#2F3C41]`}
                      >
                        Analysis
                      </button>
                    </div>
                  </div>

                  {isMapActive && <MapTable />}
                  {isCompareActive && <CompareTable />}
                </div>
              </>
            )}
          </div>
        </div>
        <ConfirmationModal handleStorageClear={handleStorageClear} />
      </main>
    </div>
  );
};

export default LiveTiming;
