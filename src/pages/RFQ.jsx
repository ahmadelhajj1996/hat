import { useParams } from "react-router-dom";
import useRFQs from "../hooks/Data/useRFQs";
import Breadcrumbs from "../components/sections/Breadcrumbs";
import Statistics from "../components/Statistics";
import { useMemo } from "react";
import Table from "../components/Table";
import { RFQDetailscols, RFQcols } from "../utils/columns";
import { Tags } from "lucide-react";
import { useTranslation } from "react-i18next";
import Button from "../components/forms/Button";
import { useModal } from "../hooks/useModal";
import QuotationView from "../components/dataModals/QuotationView";

function RFQ() {
  const { batch_number } = useParams();
  const { i18n } = useTranslation();
  const {
    isOpen: showOpen,
    modalData: showData,
    openModal: openShowModal,
    closeModal: closeShowModal,
  } = useModal();

  const {
    rfqs,
    isFetched,
    refetch,
    updateStatus,
    comparison,
    quotation,
    quotationFetched,
    selectBestQuotation,
    isSelectingBest,
    handlePrint,
  } = useRFQs({
    batch_number,
    quotation_rfq_id: showOpen ? showData : null,
  });

  const {
    warehouse,
    requested_date,
    expiry_date,
    items = [],
    suppliers = [],
  } = useMemo(() => rfqs?.[0] ?? {}, [rfqs]);

  const areAllSuppliersQuoted = useMemo(() => {
    return (
      suppliers.length > 0 &&
      suppliers.every((supplier) => supplier.status === "quoted")
    );
  }, [suppliers]);

  const handleCreatePurchaseOrder = () => {
    selectBestQuotation({
      url: `quotations/compare/${batch_number}/select-best`,
    });
    refetch();
  };

  const winner = useMemo(() => {
    return comparison?.winner?.supplier?.[i18n.language];
  }, [comparison, i18n]);

  console.log("", quotation);

  return (
    <>
      <Breadcrumbs title={"RFQ Items"} />

      <div className="mt-14 flex flex-col gap-y-6 md:ms-18 ">
        {isFetched && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              <Statistics
                items={[
                  {
                    icon: Tags,
                    title: warehouse?.[i18n.language],
                    description: "warehouse",
                    type: "info",
                  },
                  {
                    icon: Tags,
                    title: requested_date,
                    description: "requested date",
                    type: "info",
                  },
                  {
                    icon: Tags,
                    title: expiry_date,
                    description: "expiry date",
                    type: "info",
                  },
                ]}
              />
            </div>

            <div className="py-2 flex flex-col gap-4">
              <span className=" description ps-2 ">RFQ Items</span>
              <Table
                columns={RFQcols}
                data={items ?? []}
                rowsPerPage={10}
                actions={{
                  showView: false,
                  showEdit: false,
                  showDelete: false,
                }}
              />
            </div>
            
            {areAllSuppliersQuoted && (
              <>
                <div className="flex justify-between">
                  {/* <Button
                    className="  rounded-md gradient-bg px-12"
                    title={isComparing ? "Loading..." : "The Best Quotation"}
                    onClick={refetchComparison}
                    disabled={isComparing}
                  /> */}

                  <Button
                    className="  rounded-md gradient-bg px-12"
                    title={
                      isSelectingBest
                        ? "Creating..."
                        : "Create Order From the Best suppliers Quotation"
                    }
                    onClick={handleCreatePurchaseOrder}
                    disabled={isSelectingBest}
                  />
                </div>
              </>
            )}

            <div className="py-2 flex flex-col gap-4">
              <span className=" description ps-2 ">
                Suppliers We Sent them the RFQ
              </span>

              <Table
                columns={RFQDetailscols}
                data={suppliers ?? []}
                rowsPerPage={10}
                actions={{ showView: true, showEdit: false, showDelete: false }}
                meta={{
                  onSent(row) {
                    updateStatus(row.id, "sent");
                  },
                  onCancel(row) {
                    updateStatus(row.id, "cancelled");
                  },
                  onShow(row) {
                    // create purchase Order
                    console.log("", row?.id);
                  },
                  onClose(row) {
                    updateStatus(row.id, "closed");
                  },
                  onViewQuotation(row) {
                    openShowModal("add", row?.id);
                  },
                  onDelete(row) {
                    console.log("", row.id);
                  },
                  onPrint(row) {
                    handlePrint(row);
                  },
                }}
              />
            </div>
          </>
        )}
      </div>
      <QuotationView
        isOpen={showOpen}
        onClose={closeShowModal}
        data={quotation}
        confirm={() => {
          closeShowModal();
        }}
        close={() => {
          closeShowModal();
        }}
        isFetched={quotationFetched}
      />
    </>
  );
}

export default RFQ;
