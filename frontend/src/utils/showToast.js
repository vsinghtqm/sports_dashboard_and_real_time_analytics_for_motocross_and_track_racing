import { toast } from "react-toastify";

// Store multiple toast IDs using a key
const activeToasts = {};

export const showToast = (
  message,
  type = "info",
  options = {},
  toastKey = "default"
) => {
  // If toast for this key is already active, don't show again
  if (activeToasts[toastKey] && toast.isActive(activeToasts[toastKey])) {
    return;
  }

  // Show new toast and store its ID
  activeToasts[toastKey] = toast[type](message, {
    ...options,
    onClose: () => {
      activeToasts[toastKey] = null;
    },
  });
};

// Optionally expose a dismiss function
export const dismissToast = (toastKey) => {
  if (activeToasts[toastKey]) {
    toast.dismiss(activeToasts[toastKey]);
    activeToasts[toastKey] = null;
  }
};
