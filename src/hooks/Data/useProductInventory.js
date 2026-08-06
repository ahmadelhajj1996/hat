import { useMemo } from "react";
import { useGet } from "../useApi";
import useSearch from "../useSearch";

export default function useProductInventory({ id, i18n }) {
  const endpoint = useMemo(() => {
    if (!id) return "products";
    return `products/${id}/inventory`;
  }, [id]);

  const {
    data = [],
    isFetched,
    refetch,
  } = useGet(["product-inventory", id], endpoint, {
    enabled: true,
    keepPreviousData: false,
    refetchOnMount: true,
    select: (response) => response?.data || [],
  });

  const total = useMemo(() => {
    return data?.total;
  }, [data]);

  const { search, setSearch, filteredData } = useSearch(
    data?.warehouses ?? [],
    ["warehouse.name.en", "warehouse.name.ar"],
  );

  const { data: products = [] } = useGet(
    ["products-in-stock"],
    "products-in-stock",
    {
      enabled: true,
      keepPreviousData: false,
      select: (response) => response?.data || [],
    },
  );

  const productOptions = useMemo(() => {
    return products?.map((item) => ({
      ...item,
      label: item?.label?.[i18n.language],
    }));
  }, [products, i18n.language]);

  return {
    total,
    isFetched,
    refetch,
    search,
    setSearch,
    filteredData,
    products,
    productOptions,
  };
}
