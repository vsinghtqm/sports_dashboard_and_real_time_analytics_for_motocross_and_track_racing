import { Fragment } from "react";
import {
  Dialog,
  DialogPanel,
  DialogTitle,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { ImSpinner2 } from "react-icons/im";
import { showToast } from "../utils/showToast";
import { useSelector } from "react-redux";

export default function Overlay({
  children,
  open = false,
  setOpen,
  onClose,
  className = "",
  title,
  additionalClass = "px-0",
  isLoading,
}) {
  const { activeRiders } = useSelector((state) => state.fetchData);

  const closeOverlay = () => {
    if (activeRiders?.length > 0) {
      setOpen(false);
      if (onClose) onClose();
    } else {
      showToast("Please select a rider first", "error");
    }
  };
  return (
    <Transition show={open}>
      <Dialog className="relative z-20" onClose={closeOverlay}>
        <TransitionChild
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" />
        </TransitionChild>

        <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div className="block sm:flex max-h-full w-full max-w-full sm:min-h-full sm:min-w-full items-end justify-center p-4 text-center sm:items-center sm:p-4">
            <TransitionChild
              enter="ease-out duration-300"
              enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
              enterTo="opacity-100 translate-y-0 sm:scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 translate-y-0 sm:scale-100"
              leaveTo="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
            >
              <DialogPanel className="relative transform rounded-lg bg-white text-left shadow-xl transition-all max-h-dialog sm:my-8 sm:w-full sm:max-w-2xl">
                <div className="absolute z-50 right-0 top-0 pr-3 pt-3 sm:pr-9 sm:pt-6 block">
                  <button
                    type="button"
                    className="rounded-md p-2.5 bg-[#4E4D4D] outline-none text-[#878787] hover:text-white hover:bg-red-500/90"
                    onClick={() => closeOverlay()}
                  >
                    <span className="sr-only">Close</span>
                    <XMarkIcon className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
                <div
                  className={`max-h-dialog bg-[#3C3C3C]  shadow-inner shadow-[#5c5c5c] px-6 sm:px-8 lg:px-10 py-3 overflow-auto`}
                >
                  {isLoading && (
                    <div className="absolute inset-0 bg-black bg-opacity-10 z-50 flex items-center justify-center rounded-lg">
                      <ImSpinner2 className="my-3 mx-auto animate-spin text-5xl text-white/70" />
                    </div>
                  )}
                  <div className={className}>
                    {title && (
                      <Fragment>
                        <DialogTitle
                          className={`text-lg text-white mt-5 sm:mt-0 ${additionalClass}`}
                        >
                          {title}
                        </DialogTitle>
                        {/* <hr className="my-2 opacity-50" /> */}
                      </Fragment>
                    )}
                    {children}
                  </div>
                </div>
              </DialogPanel>
            </TransitionChild>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}
