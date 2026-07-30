 import { Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import Breadcrumbs from "../components/sections/Breadcrumbs";
import Statistics from "../components/Statistics";
import Table from "../components/Table";
import { RFQscols } from "../utils/columns";
import { useModal } from "../hooks/useModal";
import { useForm } from "../hooks/useForm";
import useRFQs from "../hooks/Data/useRFQs";
import usePurchaseOrders from "../hooks/Data/usePurchaseOrders";
import Control from "../components/Control";
import RFQForm from "../components/reusableforms/RFQForm";
import useSettings from "../hooks/useSettings";

function RFQs() {
  const { i18n } = useTranslation();
  const navigate = useNavigate();
  const { rowsPerPage, handleRowsChange } = useSettings();
  const { isOpen, modalMode, modalData, openModal, closeModal } = useModal();

  const {
    rfqs,
    total,
    initialValues,
    handleSubmit,
    addItem,
  } = useRFQs({ modalMode, modalData, closeModal, i18n });


  const { supplieroptions, warehouseoptions, productoptions } =
    usePurchaseOrders({ modalMode, modalData, closeModal, i18n });

  const { formikProps } = useForm({
    onSubmit: handleSubmit,
    initialValues,
  });

  return (
    <>
      <Breadcrumbs title={"RFQs"} />
      <div className="mt-14 flex flex-col gap-y-6 md:ms-18 ">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <Statistics
            items={[
              {
                icon: Users,
                title: total,
                description: "Total RFQs",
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
        <Table
          columns={RFQscols}
          data={rfqs ?? []}
          rowsPerPage={rowsPerPage}
          actions={{ showView: true, showEdit: false, showDelete: false }}
          onView={(row) => navigate(`/rfqs/${row.batch_number}`)}
          meta={{
            navigate,
          }}
        />
      </div>

      <RFQForm
        isOpen={isOpen}
        onClose={closeModal}
        modalMode={modalMode}
        formikProps={formikProps}
        isLoading={addItem.isPending}
        supplieroptions={supplieroptions}
        warehouseoptions={warehouseoptions}
        productoptions={productoptions}
      />
    </>
  );
}

export default RFQs;
