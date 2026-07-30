import { useMemo, useState } from "react";
import { Tags } from "lucide-react";
import Breadcrumbs from "../components/sections/Breadcrumbs";
import Statistics from "../components/Statistics";
import Table from "../components/Table";
import { quotationcols } from "../utils/columns";
import usePurchaseQuotations from "../hooks/Data/usePurchaseQuotations";
import { useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Button from "../components/forms/Button";
function PurchaseQuotations() {
  const { batch_number } = useParams();
  const [rowsPerPage] = useState(5);
  const navigate = useNavigate();
  const { i18n } = useTranslation();

  const {
    data,
    isFetched,
    isComparing,
    comparison,
    fetchComparison,
    selectBestQuotation,
    isSelectingBest,
  } = usePurchaseQuotations({ batch_number });

  const handleShowBest = () => {
    fetchComparison();
    console.log("done");
  };

  console.log("" , comparison );
  
  const handleCreatePurchaseOrder = () => {
    selectBestQuotation({
      url: `quotations/compare/${batch_number}/select-best`,
    });
  };

  const maps = useMemo(
    () => data?.quotations?.map((item) => item.status),
    [data],
  );

  const isBatchSettled = useMemo(() => {
    return maps?.length > 0 && !maps.includes("draft");
  }, [maps]);

  const winner = useMemo(() => {
    return isBatchSettled ? comparison?.winner.supplier[i18n.language] : null;
  }, [comparison, i18n, isBatchSettled]);

  const cost = useMemo(() => {
    return isBatchSettled ? comparison?.winner.grand_total : null;
  }, [comparison, isBatchSettled]);

  return (
    <>
      <Breadcrumbs title={"Quotations"} />

      <div className="mt-14 flex flex-col gap-y-6 md:ms-18 ">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <Statistics
            items={[
              {
                icon: Tags,
                title: batch_number,
                description: "Reference Number",
                type: "info",
              },
              {
                icon: Tags,
                title: winner,
                description: "the best quotation",
                type: "info",
              },
              {
                icon: Tags,
                title: cost ? `${cost} AED ` : "",
                description: "the best Cost",
                type: "info",
              },
            ]}
          />
        </div>

        <div className="py-8 flex flex-col gap-12">
          {!isBatchSettled && isFetched && (
            <div className="flex justify-between">
              <Button
                className="  rounded-md gradient-bg px-12"
                title={isComparing ? "Loading..." : "The Best Quotation"}
                onClick={handleShowBest}
                disabled={isComparing}
              />

              {comparison?.winner && (
                <Button
                  className="  rounded-md gradient-bg px-12"
                  title={
                    isSelectingBest ? "Creating..." : "Create Purchase Order"
                  }
                  onClick={handleCreatePurchaseOrder}
                  disabled={isSelectingBest}
                />
              )}
            </div>
          )}
          <Table
            columns={quotationcols}
            data={data?.quotations ?? []}
            rowsPerPage={rowsPerPage}
            actions={{ showView: true, showEdit: false, showDelete: false }}
            onView={(row) => navigate(`/quotations/${row.id}`)}
          />
        </div>
      </div>
    </>
  );
}

export default PurchaseQuotations;
