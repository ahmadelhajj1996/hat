import { useMemo } from "react";
import { useGet, usePatch } from "../useApi";
import notify from "../../utils/toastr";
import useSearch from "../useSearch";

export default function usePurchaseOrders({ i18n }) {

  const { data = [], refetch } = useGet(
    ["purchase-orders"],
    "purchase-orders",
    {
      enabled: true,
      keepPreviousData: false,

      select: (response) => response?.data || [],
    },
  );

  const total = useMemo(() => {
    return data?.total;
  }, [data]);

  const { search, setSearch, filteredData } = useSearch(data?.orders ?? [], []);

  const updateStatusMutation = usePatch({
    invalidateQueries: ["purchase-orders"],

    onSuccess: async () => {
      notify("done", "success", i18n.language);
      await refetch();
    },

    onError: () => {
      notify("something went wrong!", "error", i18n.language);
    },
  });

  const updateStatus = async (id, status) => {
    try {
      await updateStatusMutation.mutateAsync({
        url: `/purchase-orders/${id}/status`,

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
