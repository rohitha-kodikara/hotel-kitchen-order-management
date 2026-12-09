// import { useSelector } from "react-redux";
// import { menuItems } from "../data/data";
import { useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
// import { menuItems } from "../data/data";

export function useMenuFilters() {
  //adding useSearchParams for filtering purpose.
  const [searchParams, setSearchParams] = useSearchParams();

  //getting the menu items from the redux store
  const menuItems = useSelector((state) => state.menu.menuItems);

  //getting the values from the URL
  const searchQuery = searchParams.get("search") || "";
  const menuCategory = searchParams.get("category") || "all";
  const soldOutOnly = searchParams.get("soldOut") === "true";

  function updateSearchParams(key, value) {
    const params = new URLSearchParams(searchParams);

    //clears the url params if the value is empty
    const defaultValues = {
      search: "",
      category: "all",
      soldOut: "false",
    };

    if (value === null || value === defaultValues[key]) {
      params.delete(key);
    } else {
      params.set(key, value);
    }

    setSearchParams(params);
  }

  const filteredItems = menuItems.filter((item) => {
    const matchedSearch = item.itemName
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchedCategory =
      menuCategory === "all" || item.category === menuCategory;
    const matchedSoldOut = !soldOutOnly || !item.available;

    return matchedSearch && matchedCategory && matchedSoldOut;
  });

  return {
    updateSearchParams,
    filteredItems,
    menuCategory,
  };
}
