import { Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import Breadcrumbs from "../components/sections/Breadcrumbs";
import Statistics from "../components/Statistics";
import Control from "../components/Control";
import Table from "../components/Table";
import { salesRFQcols } from "../utils/columns";
import { useModal } from "../hooks/useModal";
import { useForm } from "../hooks/useForm";
import useSaleRFQs from "../hooks/Data/useSaleRFQs";
import SalesRFQForm from "../components/reusableforms/SalesRFQForm";
import useSettings from "../hooks/useSettings";
import QuotationView from "../components/dataModals/QuotationView";
import { useMemo } from "react";
import notify from "../utils/toastr";
import useProducts from "../hooks/Data/useProducts";
import { salerfqSchema } from "../utils/validator";
import useProductInventory from "../hooks/Data/useProductInventory";
import RFQView from "../components/dataModals/RFQView";

function Customer() {
  const { id } = useParams();
  const { i18n } = useTranslation();
  const navigate = useNavigate();
  const { rowsPerPage, handleRowsChange } = useSettings();

  const { isOpen, modalMode, modalData, openModal, closeModal } = useModal();

  const {
    isOpen: viewOpen,
    modalData: viewData,
    openModal: openViewModal,
    closeModal: closeViewModal,
  } = useModal();

  const {
    isOpen: showOpen,
    modalData: showData,
    openModal: openShowModal,
    closeModal: closeShowModal,
  } = useModal();

  const batch_number = useMemo(() => viewData?.batch_number, [viewData]);

  const {
    data,
    total,
    initialValues,
    handleSubmit,
    addItem,
    updateStatus,
    quotation,
    updateQuotationStatus,
    current,
  } = useSaleRFQs({
    modalMode,
    modalData,
    closeModal,
    i18n,
    id,
    batch_number,
    row_id: showData?.id,
  });

  const { productOptions } = useProductInventory({ id, i18n });

  const { formikProps } = useForm({
    onSubmit: handleSubmit,
    initialValues,
    validationSchema: salerfqSchema,
  });

  return (
    <>
      <Breadcrumbs title={"My RFQs"} />
      <div className="mt-14 flex flex-col gap-y-6 md:ms-18 ">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <Statistics
            items={[
              {
                icon: Users,
                title: total,
                description: "My RFQs No.",
                type: "info",
              },
            ]}
          />
        </div>

        <Control
          selectedLabel=" Filter Active : "
          rowsPerPage={rowsPerPage}
          setRowsPerPage={handleRowsChange}
          onClickPostfix={() => console.log("Postfix Clicked")}
          onAdd={() => openModal("add")}
          title="Add RFQ"
        />

        <div className="">
          <Table
            columns={salesRFQcols}
            data={data?.rfqs ?? []}
            rowsPerPage={rowsPerPage}
            actions={{ showView: true, showEdit: false, showDelete: false }}
            onView={(row) => navigate(`/rfqs/${row.batch_number}`)}
            meta={{
              navigate,
              onSent(row) {
                updateStatus(row.id, "sent");
              },
              onCancel(row) {
                updateStatus(row.id, "sent");
              },
              onViewRFQ(row) {
                openShowModal("add", row);
              },
              onViewQuotation(row) {
                openViewModal( "add" , row )

              },
              onAccept(row){
                  updateStatus(row.id, "converted");
              },
            }}
          />
        </div>
      </div>

      <SalesRFQForm
        isOpen={isOpen}
        onClose={closeModal}
        modalMode={modalMode}
        formikProps={formikProps}
        isLoading={addItem.isPending}
        productoptions={productOptions}
      />

      <RFQView
        isOpen={showOpen}
        onClose={closeShowModal}
        data={current?.items ?? []}
        confirm={() => {
          closeShowModal();
        }}
        close={() => {
          closeShowModal();
        }}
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

export default Customer;
