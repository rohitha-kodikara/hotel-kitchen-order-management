import { useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";

export function useMenuFilters() {
  //adding useSearchParams for filtering purpose.
  const [searchParams, setSearchParams] = useSearchParams();

  //getting the menu items from the redux store
  const menuItems = useSelector((state) => state.menu.menuItems);

  //getting the search query from the URL
  const searchQuery = searchParams.get("search") || "";

  function updateSearchParams(key, value) {
    const params = new URLSearchParams(searchParams);

    if (value === "" || value === null) {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    setSearchParams(params);
  }

  const fileteredItems = menuItems.filter((item) => {
    const matchedSearch = item.itemName
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchedSearch;
  });

  return {
    updateSearchParams,
    fileteredItems,
  };
}
