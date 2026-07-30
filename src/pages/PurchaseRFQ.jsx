import { useState } from "react";
import { Tags } from "lucide-react";
import Breadcrumbs from "../components/sections/Breadcrumbs";
import Statistics from "../components/Statistics";
import Table from "../components/Table";
import { RFQcols, PurchaseRFQSuppliercols } from "../utils/columns";
import usePurchaseRFQ from "../hooks/Data/usePurchaseRFQ";
import { useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useModal } from "../hooks/useModal";

function PurchaseRFQ() {
  const { batch_number } = useParams();
  const { i18n } = useTranslation();
  const navigate = useNavigate();

  const { modalMode, modalData, openModal, closeModal } = useModal();

  const {
    isFetched,
    rfqs,
    items,
    warehouse,
    requested_date,
    expiry_date,
    updateStatus,
  } = usePurchaseRFQ({ i18n, batch_number, modalData, closeModal, modalMode });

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
                  {
                    icon: Tags,
                    title: items?.length,
                    description: "Products No.",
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

            <div className="py-2 flex flex-col gap-4">
              <span className=" description ps-2 ">
                Suppliers We Sent them the RFQ
              </span>
              <Table
                columns={PurchaseRFQSuppliercols}
                data={rfqs ?? []}
                rowsPerPage={10}
                actions={{ showView: true, showEdit: false, showDelete: false }}
                onView={(row) => navigate(`/quotations/${row.id}`)}
                meta={{
                  onSent(row) {
                    updateStatus(row.id, "sent");
                  },
                  onQueted(row) {
                    openModal("add", row);
                  },
                  onCancel(row) {
                    updateStatus(row.id, "cancelled");
                  },
                  onReject(row) {
                    updateStatus(row.id, "cancelled");
                  },
                }}
              />
            </div>
          </>
        )}
      </div>

      {/*
                Route::get('quotations/compare/{batchNumber}', [QuotationController::class, 'compareByBatch']);

                Route::post('quotations/compare/{batchNumber}/select-best', [PurchaseOrderController::class, 'selectBest']);
              
                then create purchase order then .... invoice , etc... 

            */}
    </>
  );
}

export default PurchaseRFQ;
