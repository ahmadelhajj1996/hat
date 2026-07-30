import { useMemo } from "react";
import {  useGet } from "../useApi";
import useSearch from "../useSearch";

export default function useProductInventory({  id }) {

    const endpoint = useMemo(() => {
    if (!id) return "products";
    return `products/${id}/inventory`;
  }, [id]);

  const {
    data = [],
    isFetched,
    refetch,
  } = useGet(["product-inventory" , id], endpoint, {
    enabled: true,
    keepPreviousData: false,
    refetchOnMount: true,
    select: (response) => response?.data || [],
  });

  const total = useMemo(() => {
    return data?.total;
  }, [data]);

  const { search, setSearch, filteredData } = useSearch(data?.warehouses ?? [], [
    "warehouse.name.en",
    "warehouse.name.ar",
  ]);

  return {
    total,
    isFetched,
    refetch,
    search,
    setSearch,
    filteredData,
  };
}
