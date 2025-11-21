import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Outlet } from "react-router-dom";
import {
  fetchCategoriesList,
  fetchRiderList,
  setSelectedCategory,
} from "../../redux/slice/fetchData";
import { useCookie } from "../../hooks/useCookie";

const UserLayout = () => {
  const dispatch = useDispatch();
  const { categoryList, selectedCategory } = useSelector(
    (state) => state.fetchData
  );
  const { isOnline } = useSelector((state) => state?.configuration);
  const token = useCookie("AuthToken");

  useEffect(() => {
    const initializeData = async () => {
      let response = null;
      let allCategories = [];
      if (isOnline) {
        response = await dispatch(fetchCategoriesList({ jwt: token }));
        allCategories = response?.payload || [];
      } else {
        allCategories = categoryList || [];
      }

      let category = selectedCategory;

      // Fallback to SSP if local category is not valid
      if (!category?.id) {
        category = allCategories.find((item) => item.sort_name === "SSP");
      }

      if (category) {
        dispatch(setSelectedCategory(category));
        if (isOnline)
          dispatch(fetchRiderList({ jwt: token, category_id: category.id }));
      }
    };

    initializeData();
  }, []);

  return (
    <React.Fragment>
      {/* Optional: User-specific header or wrapper */}
      <Outlet />
    </React.Fragment>
  );
};

export default UserLayout;
