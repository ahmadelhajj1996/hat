import { useMemo } from "react";
import { useGet } from "../useApi";
import useSearch from "../useSearch";

export default function useWarehouseProduct({ i18n ,  id, product_id }) {
  const endpoint = useMemo(() => {
    if (!id || !product_id) return "products";
    return `warehouses/${id}/inventory/${product_id}`;
  }, [id, product_id]);

  const {
    data = [],
    isFetched,
    refetch,
  } = useGet(["warehouse-product-inventory", id, product_id], endpoint, {
    enabled: true,
    keepPreviousData: false,
    refetchOnMount: true,
    select: (response) => response?.data || [],
  });

  const lang = i18n.language;

  const total = useMemo(() => {
    return data?.total;
  }, [data]);

  const warehouse = useMemo(() => {
    return data?.warehouse?.[lang];
  }, [data , lang]);

  const product = useMemo(() => {
    return data?.product?.[lang];
  }, [data , lang]);

  const { search, setSearch, filteredData } = useSearch(
    data?.transactions ?? [],
    ["type"],
  );

  return {
    total,
    warehouse,
    product,
    isFetched,
    refetch,
    search,
    setSearch,
    filteredData,
  };
}
