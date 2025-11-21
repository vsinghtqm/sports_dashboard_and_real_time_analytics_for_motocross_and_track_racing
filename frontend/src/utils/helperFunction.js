import {
  fetchLaps,
  fetchSummary,
  setComparisonLaps,
  setComparisonLapSummary,
  setLaps,
  setLapSummary,
} from "../redux/slice/fetchData";
import { setTableRows } from "../redux/slice/Config.slice";
import { dismissToast, showToast } from "./showToast";
import { WidgetSchema } from "../constants";

export const fetchSummaryFunction = async ({
  dispatch,
  token,
  rider,
  riderType = "primaryRider",
  storeIn = "lapSummary",
}) => {
  const response = await dispatch(
    fetchSummary({
      selectedRaceId: rider?.[riderType]?.race?.id,
      jwt: token,
    })
  );

  if (storeIn === "lapSummary") {
    dispatch(setLapSummary(response?.payload || []));
  } else if (storeIn === "comparisonLapSummary") {
    dispatch(setComparisonLapSummary(response?.payload || []));
  }
  dispatch(
    setTableRows(
      Math.max(
        rider?.primaryRider?.race?.position || 0,
        rider?.comparisonRider?.race?.position || 0,
        10
      )
    )
  );
  const hasData = response?.payload?.length > 0;

  if (!hasData) {
    showToast(
      "No racers in this race. Try another one.",
      "error",
      {
        autoClose: false,
        hideProgressBar: true,
      },
      "noRacers"
    );
    // dismiss invalid racer toast if no data
    dismissToast("invalidRacer");
    return;
  }

  const isRiderAvailable = response?.payload?.find(
    (item) => item.name === rider?.[riderType]?.name
  );
  if (!isRiderAvailable) {
    showToast(
      "Racer not in this race. Pick a different one.",
      "error",
      {
        autoClose: false,
        hideProgressBar: true,
      },
      "invalidRacer"
    );
    // dismiss "noRacers" if it was shown before
    dismissToast("noRacers");
    return;
  }

  // If data is present and rider is valid, dismiss both toasts
  dismissToast("noRacers");
  dismissToast("invalidRacer");
};

export const fetchLapsFunction = async ({
  dispatch,
  token,
  rider,
  storeIn = "laps",
}) => {
  const response = await dispatch(
    fetchLaps({ selectedRaceId: rider?.race?.id, jwt: token })
  );

  if (storeIn === "laps") {
    dispatch(setLaps(response?.payload || []));
  } else if (storeIn === "comparisonLaps") {
    dispatch(setComparisonLaps(response?.payload || []));
  }
};

export const GetWidgetSettings = ({
  widgets,
  widgetId,
  mergeWithSchema = "",
  mergeObject = {},
}) => {
  const parsedSettings = { ...(widgets?.[widgetId] || {}) };

  for (const key in mergeObject) {
    parsedSettings[key] = parsedSettings.hasOwnProperty(key)
      ? parsedSettings[key]
      : mergeObject[key];
  }

  if (mergeWithSchema && mergeWithSchema.length > 0) {
    const defaultSettings = WidgetSchema["WidgetBase"];
    const mergedSettings = {};

    for (const key in defaultSettings) {
      mergedSettings[key] = parsedSettings.hasOwnProperty(key)
        ? parsedSettings[key]
        : defaultSettings[key].default;
    }

    const schemaSettings = WidgetSchema[mergeWithSchema];
    if (!schemaSettings) return parsedSettings;

    for (const key in schemaSettings) {
      mergedSettings[key] = parsedSettings.hasOwnProperty(key)
        ? parsedSettings[key]
        : schemaSettings[key].default;
    }

    mergedSettings.type = mergeWithSchema;
    return mergedSettings;
  } else {
    parsedSettings.type = mergeWithSchema;
    return parsedSettings;
  }
};
