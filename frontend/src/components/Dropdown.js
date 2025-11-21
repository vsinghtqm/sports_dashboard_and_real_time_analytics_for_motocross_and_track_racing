import React, { useRef, useEffect } from "react";
import { getBikeMakerLogo, getCountryFlag } from "../constants";
import clsx from "clsx";

const Dropdown = ({
  label,
  items = [],
  onSelect,
  selectedValue,
  dropdownKey,
  openDropdown,
  setOpenDropdown,
  selectedCategory,
  selectedData = [],
  className = "",
  optionsWrapperClassName = "",
  disabled,
}) => {
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    }

    if (openDropdown === dropdownKey) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [openDropdown, dropdownKey, setOpenDropdown]);

  return (
    <div
      ref={dropdownRef}
      className={clsx(
        `${dropdownKey.includes("rider") ? "" : "relative"} ${className}`
      )}
    >
      <button
        onClick={() =>
          setOpenDropdown(openDropdown === dropdownKey ? null : dropdownKey)
        }
        className={`w-full flex bg-[#505050] relative text-left px-6 py-2 rounded-md text-white outline-none ${
          openDropdown === dropdownKey ? "active-drop" : ""
        }`}
        disabled={disabled}
        title={selectedValue || label}
      >
        <span className="truncate flex-1">{selectedValue || label}</span>
        <span className="absolute right-2 top-2">▾</span>
      </button>

      {openDropdown === dropdownKey &&
        !["rider", "rider1", "rider2", "rider3"].includes(dropdownKey) && (
          <ul
            className={clsx(
              `fixed z-10 w-fit mt-1 bg-[#494949] text-white rounded-md max-h-60 overflow-y-auto shadow`
            )}
          >
            {items.map((item, index) => (
              <li
                key={index}
                onClick={() => {
                  onSelect(item);
                  setOpenDropdown(null);
                }}
                className="px-10 py-2 hover:bg-[#5A5858] cursor-pointer"
              >
                {item.label}
              </li>
            ))}
          </ul>
        )}

      {openDropdown === dropdownKey &&
        ["rider", "rider1", "rider2", "rider3"].includes(dropdownKey) && (
          <div
            className={clsx(
              `fixed z-10 min-w-fit whitespace-nowrap mt-2 bg-[#494949] rounded-md shadow p-3 space-y-2 max-h-[250px] overflow-auto ${optionsWrapperClassName}`
            )}
          >
            {items?.length > 0 ? (
              items?.map((racer, index) => (
                <div
                  key={index}
                  // htmlFor={`rider${index}`}
                  onClick={() => onSelect(racer)}
                  className={`flex items-center cursor-pointer rounded border transition
                ${
                  racer.name === selectedValue
                    ? "border-[#29C4FC] bg-[#29C4FC]/10 hover:bg-[#29C4FC]/20"
                    : "border-transparent bg-[#3E3E3E] hover:bg-[#383838]"
                }`}
                >
                  <div className="text-white px-3">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M3.62743 12.426C3.62743 10.2709 6.30075 9.10878 7.86533 10.6732C8.05547 10.8633 8.23451 11.137 8.3574 11.4011C8.66279 12.057 8.66504 12.7635 8.37178 13.42C7.8194 14.6575 6.38326 15.2499 5.11852 14.6853C4.21777 14.2831 3.62743 13.3765 3.62743 12.426ZM11.5609 0H12.6024C14.1025 0.0487036 15.5775 0.321166 16.8821 0.978751C17.4813 1.28068 17.995 1.5372 18.5195 1.91677C18.7812 2.10604 18.9871 2.26688 19.2302 2.47123L19.9017 3.06503C19.9894 3.13765 20.0005 3.17388 20.0683 3.25985C20.1218 3.32779 20.1574 3.3602 20.2213 3.42312C20.5444 3.7422 20.8021 4.08867 21.082 4.4601C22.109 5.82294 23.057 8.33611 23.057 10.0763C22.8508 10.0718 22.5884 9.98163 22.3884 9.93171L15.5201 8.21461C15.039 8.09432 13.3881 7.63623 12.9808 7.63623C11.7098 7.63623 10.857 8.5077 10.857 9.75995V14.0526C10.857 15.6224 11.8641 15.9945 13.0543 16.4192C16.0271 17.4797 19.1554 18.7599 22.1249 19.8194C22.3507 19.9 22.7492 20.0893 22.9666 20.1075C22.9118 20.7671 22.258 21.7623 21.7403 22.1795C21.5562 22.3279 21.4673 22.4215 21.2527 22.5506C20.4451 23.0363 19.9547 23.1347 18.9904 23.1347C18.2687 23.1347 14.5655 21.9996 13.5586 21.7435L2.93154 18.815C1.29226 18.2436 0.012622 16.6277 0.012622 14.9563C0.012622 12.0683 -0.128982 11.2465 0.536402 8.5668C0.754441 7.68927 1.22761 6.56164 1.63925 5.78376C1.48985 5.5607 0.993453 5.11526 0.769347 4.89133C0.30259 4.4244 0.012622 4.31365 0.012622 3.75035C0.012622 3.46159 0.244874 3.30647 0.444194 3.18792C0.57332 3.11114 0.631209 3.0841 0.765707 3.01234C0.900379 2.94059 0.938336 2.9035 1.08133 2.83087L2.37674 2.18334C2.81143 1.96599 3.27749 1.7951 3.74338 1.60722C5.09616 1.06125 6.82384 0.587909 8.30731 0.342138C9.34828 0.169509 10.4523 0.0339712 11.5609 0Z"
                        fill="white"
                      />
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M15.3756 15.7696C15.3756 15.9174 15.5332 15.9313 15.7652 16.0126L17.2451 16.566C17.5813 16.6861 17.8626 16.7974 18.1963 16.9253C18.9823 17.2264 22.5808 18.5233 23.0571 18.752V11.4771L21.1502 10.9892C20.6011 10.8519 15.7042 9.57922 15.3756 9.57922V15.7696Z"
                        fill="white"
                      />
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M12.2126 9.62447V14.2785C12.2126 14.4692 12.3572 14.6522 12.4749 14.7392C12.7077 14.9115 13.6803 15.2001 14.0201 15.363V9.21785C13.7932 9.16499 13.0742 8.94678 12.8903 8.94678C12.5219 8.94678 12.2126 9.23692 12.2126 9.62447Z"
                        fill="white"
                      />
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M4.98303 12.3355C4.98303 13.964 7.24229 13.9748 7.24229 12.3355C7.24229 11.7665 6.75231 11.2963 6.02227 11.2963C5.50508 11.2963 4.98303 11.8133 4.98303 12.3355Z"
                        fill="white"
                      />
                    </svg>
                  </div>
                  {/* Position */}
                  {racer.position && (
                    <div className="text-white text-xs mr-2">
                      {racer.position}
                    </div>
                  )}

                  {/* Rider Info */}
                  <div className="flex-1 flex items-center">
                    <span className="text-sm font-semibold bg-[#383838] p-2 text-white w-12 flex justify-center items-center">
                      #{racer.status}
                    </span>
                    <span className="text-white text-sm truncate mx-4 w-[200px]">
                      {racer.name}
                    </span>
                  </div>

                  {/* Make */}
                  <img
                    src={getBikeMakerLogo(racer.make)}
                    height={36}
                    width={60}
                    alt={racer.make}
                    title={racer.make}
                    className="object-contain h-[36px] w-[85px] mx-2"
                  />

                  <img
                    src={getCountryFlag(racer.address)}
                    height={36}
                    width={36}
                    alt={racer.address}
                    title={racer.address}
                    className="object-contain mx-2"
                  />
                  {/* {dropdownKey === "rider2" ? (
                    <input
                      type="radio"
                      checked={selectedData?.some(
                        (data) =>
                          data.id === racer.id &&
                          data.category_id === selectedCategory?.id
                      )}
                      onClick={(e) => e.stopPropagation()}
                      onChange={() => {
                        onSelect(racer);
                      }}
                      id={`rider${index}`}
                      className="mx-3 outline-none"
                    />
                  ) : (
                    <input
                      type="checkbox"
                      checked={selectedData?.some(
                        (data) =>
                          data.id === racer.id &&
                          data.category_id === selectedCategory?.id
                      )}
                      onChange={() => {
                        onSelect(racer);
                      }}
                      id={`rider${index}`}
                      className="mx-3"
                    />
                  )} */}
                </div>
              ))
            ) : (
              <div className="flex justify-center items-center h-full w-full text-white">
                <p>No data found</p>
              </div>
            )}
          </div>
        )}
    </div>
  );
};

export default Dropdown;
