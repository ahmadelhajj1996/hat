import { useParams } from "react-router-dom";
import Breadcrumbs from "../components/sections/Breadcrumbs";
import Table from "../components/Table";
import { supplierrfqscols } from "../utils/columns";
import useRFQs from "../hooks/Data/useRFQs";
import { useModal } from "../hooks/useModal";
import { useForm } from "../hooks/useForm";
import SupplierQutationForm from "../components/reusableforms/SupplierQutationForm";

import { useTranslation } from "react-i18next";
import RFQView from "../components/dataModals/RFQView";
import notify from "../utils/toastr";
import QuotationView from "../components/dataModals/QuotationView";

function Supplier() {

  const { id } = useParams();
  const { isOpen, modalMode, modalData, openModal, closeModal } = useModal();
  const { i18n } = useTranslation();

  const { supplierRows ,  isFetched, updateStatus } = useRFQs({ supplier_id: id, i18n });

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

  const { current, handleSubmitQuotation, quotationValues, quotation } =
    useRFQs({
      modalData,
      closeModal,
      i18n,
      id: viewData?.id,
      batch_number:  viewOpen ? viewData?.batch_number : null,
      row_id: viewData?.id,
      quotation_rfq_id: showOpen ? showData : null,
    });

  const { formikProps } = useForm({
    onSubmit: handleSubmitQuotation,
    initialValues: quotationValues,
    enableReinitialize: true,
  });
   
  console.log("" , supplierRows[0]);
  

  

  return (
    <>
      <Breadcrumbs title={"My RFQs"} />
      <div className="mt-20 flex flex-col gap-y-6 md:ms-18 ">
        {isFetched && (
          <Table
            columns={supplierrfqscols}
            data={supplierRows ?? []}
            rowsPerPage={10}
            meta={{
              onOpen(row) {
                openViewModal("add", row);
                updateStatus(row?.id, "open");
              },
              onApprove(row) {
                updateStatus(row?.id, "approved");
              },
              onReject(row) {
                updateStatus(row?.id, "rejected");
              },
              onCreate(row) {
                openModal("add", row);
              },
              onWaiting() {
                notify(" please wait  the response", "info");
              },
              onView(row) {
                openViewModal("add", row);
              },
              onViewQuotation(row) {
                openShowModal("add", row?.id);
              },

              // onClose(row) {
              //   updateStatus(row.id, "closed");
              // },
            }}
          />
        )}

        {isFetched && modalData && (
          <SupplierQutationForm
            isOpen={isOpen}
            onClose={closeModal}
            modalMode={modalMode}
            formikProps={formikProps}
          />
      )}

      </div>
      <RFQView
        isOpen={viewOpen}
        onClose={closeViewModal}
        data={current?.items ?? []}
        confirm={() => {
          closeViewModal();
        }}
        close={() => {
          closeViewModal();
        }}
      />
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
      />
    </>
  );
}

export default Supplier;
