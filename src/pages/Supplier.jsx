import { useParams } from "react-router-dom";
import Breadcrumbs from "../components/sections/Breadcrumbs";
import Table from "../components/Table";
import { supplierrfqscols } from "../utils/columns";
import useRFQs from "../hooks/Data/useRFQs";
import { useModal } from "../hooks/useModal";
import { useForm } from "../hooks/useForm";
import SupplierQutationForm from "../components/reusableforms/SupplierQutationForm";

import { useTranslation } from "react-i18next";

function Supplier() {
  const { id } = useParams();
  const { isOpen, modalMode, modalData, openModal, closeModal } = useModal();
  const { data, isFetched, refetch } = useRFQs({ id });
  const { i18n } = useTranslation();

  const { handleSubmitQuotation , quotationValues } = useRFQs({
    modalData,
    closeModal,
    i18n,
    batch_number: modalData?.batch_number,
    refetch,
  });

  const { formikProps } = useForm({
    onSubmit: handleSubmitQuotation,
    initialValues : quotationValues ,
    enableReinitialize: true,
  });

  return (
    <>
      <Breadcrumbs title={"My RFQs"} />
      <div className="mt-20 flex flex-col gap-y-6 md:ms-18 ">
        {isFetched && (
          <Table
            columns={supplierrfqscols}
            data={data ?? []}
            rowsPerPage={10}
            meta={{
              onQueted(row) {
                openModal("add", row);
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
    </>
  );
}

export default Supplier;
