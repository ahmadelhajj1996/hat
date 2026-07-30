import { useMemo } from "react";
import { useGet, usePatch } from "../useApi";
import notify from "../../utils/toastr";
import useSearch from "../useSearch";

export default function useSaleOrders({ i18n }) {
  const { data = [], refetch } = useGet(["sale-orders"], "sale-orders", {
    enabled: true,
    keepPreviousData: false,

    select: (response) => response?.data || [],
  });

  const total = useMemo(() => {
    return data?.total;
  }, [data]);

  const { search, setSearch, filteredData } = useSearch(data?.orders ?? [], [
    // "name",
  ]);

  const updateStatusMutation = usePatch({
    invalidateQueries: ["sale-orders"],

    onSuccess: async () => {
      await refetch();
      notify("done", "success", i18n.language);
    },

    onError: () => {
      notify("something went wrong!", "error", i18n.language);
    },
  });

  const updateStatus = async (id, status) => {
    try {
      await updateStatusMutation.mutateAsync({
        url: `/sale-orders/${id}/status`,

        data: {
          status,
        },
      });
    } catch (error) {
      console.error("Update status error:", error);
    }
  };

  return {
    total,
    search,
    setSearch,
    filteredData,
    updateStatus,
  };
}
