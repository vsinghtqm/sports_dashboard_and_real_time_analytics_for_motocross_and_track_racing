import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { showToast } from "../../utils/showToast";
export const fetchLaps = createAsyncThunk(
  "fetchData/fetchLaps",
  async ({ selectedRaceId, jwt }) => {
    try {
      const response = await fetch(
        `/api/dashboard/laps?race_id=${selectedRaceId}`,
        {
          headers: {
            Authorization: `Bearer ${jwt}`,
          },
        }
      );
      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Failed to fetch laps:", error);
      return [];
    }
  }
);

export const fetchRaces = createAsyncThunk(
  "fetchData/fetchRaces",
  async (
    {
      jwt,
      event,
      year,
      trackName,
      category,
      defaultRider,
      riderId,
      isComparing,
    },
    { dispatch }
  ) => {
    try {
      const response = await fetch(
        `/api/dashboard/races?event=${event}&year=${year}&trackName=${trackName}&category=${category}&defaultRider=${defaultRider}&riderId=${riderId}&isComparing=${isComparing}`,
        {
          headers: {
            Authorization: `Bearer ${jwt}`,
          },
        }
      );
      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Failed to fetch races:", error);
    }
  }
);
export const fetchRace = createAsyncThunk(
  "fetchData/fetchRace",
  async ({ selectedRaceId, jwt }) => {
    try {
      const response = await fetch(
        `/api/dashboard/races?race_id=${selectedRaceId}`,
        {
          headers: {
            Authorization: `Bearer ${jwt}`,
          },
        }
      );
      const data = await response.json();
      if (data.length > 0) {
        return data[0];
      }
      return null;
    } catch (error) {
      console.error("Failed to fetch race:", error);
      return null;
    }
  }
);
export const fetchSummary = createAsyncThunk(
  "fetchData/fetchSummary",
  async ({ selectedRaceId, jwt }) => {
    try {
      const response = await fetch(
        `/api/dashboard/summary?race_id=${selectedRaceId}`,
        {
          headers: {
            Authorization: `Bearer ${jwt}`,
          },
        }
      );
      const data = await response.json();
      return data;
    } catch (error) {
      //console.error("Failed to fetch summary:", error);
      return [];
    }
  }
);

export const fetchAllEvents = createAsyncThunk(
  "fetchData/fetchAllEvents",
  async ({ jwt, category, defaultRider, riderId }) => {
    try {
      const response = await fetch(
        `/api/dashboard/events?category=${category}&defaultRider=${defaultRider}&riderId=${riderId}`,
        {
          headers: {
            Authorization: `Bearer ${jwt}`,
          },
        }
      );
      const data = await response.json();
      return data;
    } catch (error) {
      //console.error("Failed to fetch summary:", error);
      return [];
    }
  }
);

export const fetchTrackNameByEvent = createAsyncThunk(
  "fetchData/fetchTrackNameByEvent",
  async ({ event, year, jwt }) => {
    try {
      const response = await fetch(
        `/api/dashboard/track-name?event=${event}&year=${year}`,
        {
          headers: {
            Authorization: `Bearer ${jwt}`,
          },
        }
      );
      const data = await response.json();
      return data;
    } catch (error) {
      //console.error("Failed to fetch summary:", error);
      return [];
    }
  }
);

export const fetchRacerDataAnalysis = createAsyncThunk(
  "fetchData/fetchRacerDataAnalysis",
  async ({ race1_id, race2_id, racer1_id, racer2_id, jwt }) => {
    try {
      const response = await fetch(
        `/api/dashboard/racer-compare?race1_id=${race1_id}&race2_id=${race2_id}&racer1_id=${racer1_id}&racer2_id=${racer2_id}`,
        {
          headers: {
            Authorization: `Bearer ${jwt}`,
          },
        }
      );
      const data = await response.json();
      return data;
    } catch (error) {
      //console.error("Failed to fetch summary:", error);
      return [];
    }
  }
);

export const fetchCategories = createAsyncThunk(
  "fetchData/fetchCategories",
  async ({ jwt, event, year }) => {
    try {
      const response = await fetch(
        `/api/category?event=${event}&year=${year}`,
        {
          headers: {
            Authorization: `Bearer ${jwt}`,
          },
        }
      );
      const data = await response.json();
      return data;
    } catch (error) {
      //console.error("Failed to fetch summary:", error);
      return [];
    }
  }
);

export const fetchCategoriesList = createAsyncThunk(
  "fetchData/fetchCategoriesList",
  async ({ jwt }) => {
    try {
      const response = await fetch(`/api/dashboard/category/list`, {
        headers: {
          Authorization: `Bearer ${jwt}`,
        },
      });
      const data = await response.json();
      return data;
    } catch (error) {
      //console.error("Failed to fetch summary:", error);
      return [];
    }
  }
);
export const fetchRiderList = createAsyncThunk(
  "fetchData/fetchRiderList",
  async ({ jwt, category_id }) => {
    try {
      const response = await fetch(
        `/api/dashboard/rider/list?category_id=${category_id}`,
        {
          headers: {
            Authorization: `Bearer ${jwt}`,
          },
        }
      );
      const data = await response.json();
      return data;
    } catch (error) {
      //console.error("Failed to fetch summary:", error);
      return [];
    }
  }
);

export const cascadeUpdate = createAsyncThunk(
  "fetchData/cascadeUpdate",
  async ({ fromLevel }, { dispatch, getState }) => {
    try {
      const { token } = getState().fetchData;
      const riderType = getState().fetchData?.isComparisonModalOpen
        ? "comparisonRider"
        : "primaryRider";
      let defaultActiveRider = getState().fetchData.defaultActiveRider;

      let rider = defaultActiveRider[riderType];
      // Define what each level should trigger downstream
      const shouldRunFrom = {
        rider: ["events", "track", "races", "race"],
        event: ["track", "races", "race"],
        location: ["races", "race"],
        race: ["race"],
      };

      const levelsToRun = shouldRunFrom[fromLevel] || [];

      for (const level of levelsToRun) {
        defaultActiveRider = getState().fetchData.defaultActiveRider;
        rider = defaultActiveRider[riderType];

        switch (level) {
          case "events":
            if (
              defaultActiveRider?.category?.sort_name &&
              rider?.name &&
              rider?.id
            ) {
              await dispatch(
                fetchAllEvents({
                  jwt: token,
                  category: defaultActiveRider.category.sort_name,
                  defaultRider: rider.name,
                  riderId: rider.id,
                })
              ).unwrap();
            } else {
              console.log("No category or rider name found for rider", rider);
            }
            break;

          case "track":
            if (rider?.event?.event && rider?.event?.year) {
              await dispatch(
                fetchTrackNameByEvent({
                  jwt: token,
                  event: rider.event.event,
                  year: rider.event.year,
                })
              ).unwrap();
            } else {
              console.log("No event or year found for rider", rider);
            }
            break;

          case "races":
            if (
              rider?.event?.event &&
              rider?.event?.year &&
              rider?.location &&
              defaultActiveRider?.category?.sort_name &&
              rider?.name &&
              rider?.id
            ) {
              await dispatch(
                fetchRaces({
                  jwt: token,
                  event: rider.event.event,
                  year: rider.event.year,
                  trackName: rider.location,
                  category: defaultActiveRider.category.sort_name,
                  defaultRider: rider.name,
                  riderId: rider.id,
                  isComparing: riderType === "comparisonRider" ? true : false,
                })
              ).unwrap();
            } else {
              console.log(
                "No event, year, location, category or rider name found for rider",
                rider
              );
            }
            break;

          case "race":
            if (rider?.race?.id) {
              await dispatch(
                fetchRace({
                  selectedRaceId: rider.race.id,
                  jwt: token,
                })
              ).unwrap();
            } else {
              console.log("No race ID found for rider", rider);
            }
            break;

          default:
            break;
        }
      }
    } catch (error) {
      console.log("cascadeUpdate error", error);
    }
  }
);

const fetchDataInitialState = {
  laps: [],
  comparisonLaps: [],
  races: [],
  lapSummary: [],
  events: [],
  tracks: [],
  racerAnalysisData: [],
  selectedCategory: null,
  categoryList: [],
  riderList: [],
  activeRiders: [],
  activeRidersCount: 0,
  defaultActiveRider: {},
  isComparisonTableActive: false,
  isComparisonModalOpen: false,
  // comparisonRiderList: [],
  comparisonEventList: [],
  comparisonTrackList: [],
  comparisonRaceList: [],
  comparisonLapSummary: [],
  isModalLoading: true,
  isLoading: false,
};

const fetchDataSlice = createSlice({
  name: "fetchData",
  initialState: fetchDataInitialState,
  reducers: {
    resetFetchData(state, action) {
      const keysToPreserve = action.payload || [];
      const preserved = {};
      keysToPreserve.forEach((key) => {
        preserved[key] = state[key];
      });
      return {
        ...fetchDataInitialState,
        ...preserved,
      };
    },
    setSelectedCategory(state, action) {
      state.selectedCategory = action?.payload ?? null;
    },
    setLapSummary(state, action) {
      state.lapSummary = action?.payload;
    },
    setLaps(state, action) {
      state.laps = action?.payload || [];
    },
    setActiveRiders(state, action) {
      state.activeRiders = action?.payload ?? null;
    },
    setActiveRidersCount(state, action) {
      state.activeRidersCount = action?.payload || 0;
    },
    setDefaultActiveRider(state, action) {
      state.defaultActiveRider = action?.payload ?? null;
      // Remove comparison rider related details when active rider changes
      state.isComparisonTableActive = false;
      // state.comparisonRiderList = [];
      // state.comparisonEventList = [];
      // state.comparisonLapSummary = [];
    },
    updateDefaultActiveRider(state, action) {
      const { updatedData } = action?.payload;
      for (let i = 0; i < updatedData.length; i++) {
        state.defaultActiveRider[updatedData[i].key] = updatedData[i].value;
      }
    },
    setIsComparisonTableActive(state, action) {
      state.isComparisonTableActive = action?.payload || false;
    },
    setIsModalLoading(state, action) {
      state.isModalLoading = action?.payload ?? false;
    },
    setComparisonLapSummary(state, action) {
      state.comparisonLapSummary = action?.payload;
    },
    setComparisonLaps(state, action) {
      state.comparisonLaps = action?.payload || [];
    },
    setIsComparisonModalOpen(state, action) {
      state.isComparisonModalOpen = action?.payload || false;
    },
    setIsLoading(state, action) {
      state.isLoading = action?.payload || false;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchLaps.fulfilled, (state, action) => {
      // state.laps = action.payload;
    });
    builder.addCase(fetchLaps.rejected, (state, action) => {
      // state.laps = [];
    });
    builder.addCase(fetchLaps.pending, (state, action) => {
      // state.laps = [];
    });
    builder.addCase(fetchRaces.rejected, (state, action) => {
      // state.races = [];
    });
    builder.addCase(fetchRaces.pending, (state, action) => {
      // state.races = [];
    });
    builder.addCase(fetchRaces.fulfilled, (state, action) => {
      const racesData = action?.payload;
      const firstRace = racesData?.[0];
      const riderType = state.isComparisonModalOpen
        ? "comparisonRider"
        : "primaryRider";

      if (state.isComparisonModalOpen) {
        state.comparisonRaceList = racesData;
      } else {
        state.races = racesData;
      }

      const defaultActiveRider = state.defaultActiveRider;
      const rider = defaultActiveRider[riderType];
      const riderRace = rider?.race;

      if (racesData?.length > 0 && firstRace) {
        const isValidRace = racesData.some((race) => race.id === riderRace?.id);

        if (!isValidRace) {
          state.defaultActiveRider[riderType].race = firstRace;

          state.activeRiders = state.activeRiders.map((item) => {
            if (item?.default) {
              return {
                ...item,
                [riderType]: { ...rider, race: firstRace },
              };
            }

            return item;
          });
        }
      } else {
        state.isModalLoading = false;
        showToast("No races found", "error");
      }
      console.log("fetch races", JSON.parse(JSON.stringify(state)));
    });

    builder.addCase(fetchRace.fulfilled, (state, action) => {
      if (!action?.payload) {
        showToast("No data available for this race", "error");
      }
      state.isModalLoading = false;
      state.isLoading = false;
      console.log("fetch race by id ", JSON.parse(JSON.stringify(state)));
    });
    builder.addCase(fetchRace.rejected, (state, action) => {
      // state.race = [];
      state.isModalLoading = false;
      console.log("rejected");
    });
    builder.addCase(fetchRace.pending, (state, action) => {
      // state.race = [];
      state.isModalLoading = true;
    });
    builder.addCase(fetchSummary.fulfilled, (state, action) => {

    });
    builder.addCase(fetchSummary.rejected, (state, action) => {
    });
    builder.addCase(fetchSummary.pending, (state, action) => {
    });
    builder.addCase(fetchAllEvents.fulfilled, (state, action) => {
      const eventData = action?.payload || [];
      const firstEvent = eventData?.[0];
      const riderType = state.isComparisonModalOpen
        ? "comparisonRider"
        : "primaryRider";

      if (state.isComparisonModalOpen) {
        state.comparisonEventList = eventData;
      } else {
        state.events = eventData;
      }

      const defaultActiveRider = state.defaultActiveRider;
      const rider = defaultActiveRider[riderType];
      const riderEvent = rider?.event;

      if (eventData.length > 0 && firstEvent) {
        const isValidEvent =
          riderEvent?.event &&
          riderEvent?.year &&
          eventData.some(
            (ev) => ev.event === riderEvent.event && ev.year === riderEvent.year
          );

        // If event is undefined or invalid => set firstEvent
        if (!isValidEvent) {
          // Step 1: Update defaultActiveRider
          state.defaultActiveRider[riderType].event = firstEvent;

          // Step 2: Update matching activeRider to keep in sync
          state.activeRiders = state.activeRiders.map((item) => {
            if (item?.default) {
              return {
                ...item,
                [riderType]: {
                  ...rider,
                  event: firstEvent,
                },
              };
            }

            return item;
          });
        }
      } else {
        state.isModalLoading = false;
        showToast("No events found", "error");
      }

      console.log("fetch all events", JSON.parse(JSON.stringify(state)));
    });

    builder.addCase(fetchAllEvents.rejected, (state, action) => {
      // state.lapSummary = [];
      state.isModalLoading = false;
    });
    builder.addCase(fetchAllEvents.pending, (state, action) => {
      // state.lapSummary = [];
      state.isModalLoading = true;
    });
    builder.addCase(fetchTrackNameByEvent.fulfilled, (state, action) => {
      const trackData = action?.payload;
      const firstTrack = trackData?.[0];
      const riderType = state.isComparisonModalOpen
        ? "comparisonRider"
        : "primaryRider";

      if (state.isComparisonModalOpen) {
        state.comparisonTrackList = trackData;
      } else {
        state.tracks = trackData;
      }

      const defaultActiveRider = state.defaultActiveRider;
      const rider = defaultActiveRider[riderType];
      const riderLocation = rider?.location || "";

      if (trackData?.length && firstTrack) {
        const isValidLocation =
          riderLocation &&
          trackData.some((track) => track.location === riderLocation);

        // Update defaultActiveRider if location is missing or invalid
        if (!isValidLocation) {
          state.defaultActiveRider[riderType].location = firstTrack.location;

          // Also update matching activeRider only if location is missing
          state.activeRiders = state.activeRiders.map((item) => {
            if (item?.default) {
              return {
                ...item,
                [riderType]: {
                  ...[rider],
                  location: firstTrack.location,
                },
              };
            }

            return item;
          });
        }
      } else {
        state.isModalLoading = false;
        showToast("No tracks found", "error");
      }

      // const oldTrackName = state.trackName;
      // if (oldTrackName) {
      //   const matchTrack = action?.payload.findIndex(
      //     (track) => track.location === oldTrackName
      //   );
      //   if (matchTrack === -1) {
      //     state.trackName = action?.payload[0].location;
      //   } else {
      //     state.trackName = oldTrackName;
      //   }
      // } else {
      //   state.trackName = action?.payload[0].location;
      // }
      console.log(
        "fetch track name by event",
        JSON.parse(JSON.stringify(state))
      );
    });
    builder.addCase(fetchTrackNameByEvent.rejected, (state, action) => {
      // state.lapSummary = [];
      state.isModalLoading = false;
    });
    builder.addCase(fetchTrackNameByEvent.pending, (state, action) => {
      // state.lapSummary = [];
      state.isModalLoading = true;
    });
    builder.addCase(fetchRacerDataAnalysis.fulfilled, (state, action) => {
      state.racerAnalysisData = action?.payload;
    });
    builder.addCase(fetchRacerDataAnalysis.rejected, (state, action) => {
      // state.lapSummary = [];
    });
    builder.addCase(fetchRacerDataAnalysis.pending, (state, action) => {
      // state.lapSummary = [];
    });
    builder.addCase(fetchCategories.fulfilled, (state, action) => {
      state.categories = action?.payload;
    });
    builder.addCase(fetchCategories.rejected, (state, action) => {
      // state.lapSummary = [];
    });
    builder.addCase(fetchCategories.pending, (state, action) => {
      // state.lapSummary = [];
    });
    builder.addCase(fetchSessionTypes.fulfilled, (state, action) => {
      state.sessionTypes = action?.payload;
    });
    builder.addCase(fetchSessionTypes.rejected, (state, action) => {
      // state.lapSummary = [];
    });
    builder.addCase(fetchSessionTypes.pending, (state, action) => {
      // state.lapSummary = [];
    });

    builder.addCase(fetchCategoriesList.fulfilled, (state, action) => {
      state.categoryList = action?.payload?.sort((a, b) => {
        const nameA = a.name?.toLowerCase() ?? "";
        const nameB = b.name?.toLowerCase() ?? "";
        return nameA.localeCompare(nameB);
      });
    });
    builder.addCase(fetchCategoriesList.rejected, (state, action) => {
      // state.lapSummary = [];
    });
    builder.addCase(fetchCategoriesList.pending, (state, action) => {
      // state.lapSummary = [];
    });

    builder.addCase(fetchRiderList.fulfilled, (state, action) => {
      if (action?.payload?.length) {
        state.riderList = action?.payload?.sort((a, b) => {
          const nameA = a.name?.toLowerCase() ?? "";
          const nameB = b.name?.toLowerCase() ?? "";
          return nameA.localeCompare(nameB);
        });
      } else {
        state.riderList = [];
        showToast("No racers available in this category");
      }
      state.isModalLoading = false;
      console.log("fetch riders list", JSON.parse(JSON.stringify(state)));
    });
    builder.addCase(fetchRiderList.rejected, (state, action) => {
      // state.lapSummary = [];
      state.isModalLoading = false;
    });
    builder.addCase(fetchRiderList.pending, (state, action) => {
      // state.lapSummary = [];
      state.isModalLoading = true;
    });
  },
});
export const {
  setSelectedCategory,
  resetFetchData,
  activeRiders,
  setActiveRiders,
  activeRidersCount,
  setActiveRidersCount,
  defaultActiveRider,
  setDefaultActiveRider,
  isModalLoading,
  setIsModalLoading,
  setComparisonLapSummary,
  setLapSummary,
  setLaps,
  setComparisonLaps,
  isComparisonModalOpen,
  setIsComparisonModalOpen,
  comparisonRaceList,
  setComparisonRider,
  isComparisonTableActive,
  setIsComparisonTableActive,
  updateDefaultActiveRider,
  isLoading,
  setIsLoading,
} = fetchDataSlice.actions;
export default fetchDataSlice.reducer;
