import { useMemo } from "react";
import { useGet } from "../useApi";
import useSearch from "../useSearch";

export default function useWarehouse({ i18n, id }) {
  const endpoint = useMemo(() => {
    if (!id) return "products";
    return `warehouses/${id}/inventory`;
  }, [id]);

  const {
    data = [],
    isFetched,
    refetch,
  } = useGet(["warehouse-inventory", id], endpoint, {
    enabled: true,
    keepPreviousData: false,
    refetchOnMount: true,
    select: (response) => response?.data || [],
  });

  const total = useMemo(() => {
    return data?.total;
  }, [data]);

  const warehouse = useMemo(() => {
    return data?.warehouse?.[i18n.language];
  }, [data, i18n]);

  const { search, setSearch, filteredData } = useSearch(data?.products ?? [], [
    "product.en",
    "product.ar",
  ]);

  return {
    total,
    warehouse,
    isFetched,
    refetch,
    search,
    setSearch,
    filteredData,
  };
}
