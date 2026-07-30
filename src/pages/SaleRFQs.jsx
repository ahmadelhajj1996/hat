import { useMemo, useState } from "react";
import { Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import Breadcrumbs from "../components/sections/Breadcrumbs";
import Statistics from "../components/Statistics";
import Control from "../components/Control";
import Table from "../components/Table";
import { allsalesRFQcols } from "../utils/columns";
import { useModal } from "../hooks/useModal";
import { useForm } from "../hooks/useForm";
import useSaleRFQs from "../hooks/Data/useSaleRFQs";
import QutationForm from "../components/reusableforms/QutationForm";
import usePurchaseOrders from "../hooks/Data/usePurchaseOrders";
import QuotationView from "../components/dataModals/QuotationView";
 
function SalesRFQs() {
  const { id } = useParams();
  const { i18n } = useTranslation();
  const navigate = useNavigate();
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const { isOpen, modalMode, modalData, openModal, closeModal } = useModal();

  const {
    isOpen: viewOpen,
    modalData: viewData,
    closeModal: closeViewModal,
  } = useModal();

  const batch_number = useMemo(() => viewData?.batch_number, [viewData]);
   
  const {
    total,
    filterKey,
    refetch,
    handleFilterChange,
    search,
    setSearch,
    data,
    options,
    quotationValues,
    addQuetation,
    handleSubmitQuotation,
    handleConvertToSalesOrder,
    updateStatus,
    quotation,
    updateQuotationStatus,
  } = useSaleRFQs({ modalMode, modalData, closeModal, i18n, id, batch_number });

  const { productoptions } = usePurchaseOrders({
    modalMode,
    modalData,
    closeModal,
    i18n,
  });

  const { formikProps } = useForm({
    onSubmit: handleSubmitQuotation,
    initialValues: quotationValues,
  });

  return (
    <>
      <Breadcrumbs title={"SaleRFQs"} />
      <div className="mt-14 flex flex-col gap-y-6 md:ms-18 ">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <Statistics
            items={[
              {
                icon: Users,
                title: total,
                description: "Total PurchaseRFQs",
                type: "info",
              },
            ]}
          />
        </div>

        <Control
          selectedLabel=" Filter Active : "
          selected={filterKey}
          setSelected={handleFilterChange}
          options={options}
          rowsPerPage={rowsPerPage}
          search={search}
          setSearch={setSearch}
          setRowsPerPage={setRowsPerPage}
          onClickPostfix={() => console.log("Postfix Clicked")}
          withAdd={false}
        />
        <Table
          columns={allsalesRFQcols}
          data={data?.rfqs ?? []}
          rowsPerPage={rowsPerPage}
          actions={{ showView: true, showEdit: false, showDelete: false }}
          onView={(row) => navigate(`/purchase-rfqs/${row.batch_number}`)}
          meta={{
            navigate,
            onQueted(row) {
              openModal("add", row);
            },
            onConvert(row) {
              handleConvertToSalesOrder(row.id);
              updateStatus(row.id, "closed");
              refetch();
            },
            onViewQuotation(row) {
              navigate(`/quotations/${row?.batch_number}`);

              // openViewModal("add", row);
            },

          }}
        />
      </div>

      <QutationForm
        isOpen={isOpen}
        onClose={closeModal}
        modalMode={modalMode}
        formikProps={formikProps}
        isLoading={addQuetation.isPending}
        productoptions={productoptions}
      />

      <QuotationView
        isOpen={viewOpen}
        onClose={closeViewModal}
        data={quotation}
        confirm={() => {
          updateQuotationStatus(quotation?.id, "approved");
          closeViewModal();
        }}
        close={() => {
          closeViewModal();
        }}
      />
    </>
  );
}

export default SalesRFQs;
