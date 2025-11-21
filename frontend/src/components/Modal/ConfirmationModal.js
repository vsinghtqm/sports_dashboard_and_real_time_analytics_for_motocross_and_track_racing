import React from "react";
import Overlay from "../Overlay";

const ConfirmationModal = (handleStorageClear) => {
  const [openConfirmationDialog, setOpenConfirmationDialog] = useState(false);
  return (
    <Overlay
      open={openConfirmationDialog}
      setOpen={setOpenConfirmationDialog}
      className="md:p-6 bg-[#3C3C3C] relative"
      title="Confirmation Dialog"
      onClose={() => {
        setOpenConfirmationDialog(false);
      }}
    >
      <p className="text-white mt-4">
        Are you sure you want to clear saved data ?
      </p>
      <div className="flex gap-4 mt-4 justify-center items-center">
        <button
          type="button"
          className="inline-flex w-[150px] justify-center  rounded-lg bg-[#4E4D4D] py-2 sm:px-3 sm:py-2 text-lg sm:text-sm font-semibold text-neutral-100 shadow-sm hover:bg-red-500/90"
          onClick={handleStorageClear}
        >
          Clear
        </button>
        <button
          type="button"
          className="inline-flex w-[150px] justify-center  rounded-lg bg-[#4E4D4D] py-2 sm:px-3 sm:py-2 text-lg sm:text-sm font-semibold text-neutral-100 shadow-sm hover:bg-[#29C4FC]"
          onClick={() => setOpenConfirmationDialog(false)}
        >
          Cancel
        </button>
      </div>
    </Overlay>
  );
};

export default ConfirmationModal;
