import { Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate, useLocation } from "react-router-dom";
import Breadcrumbs from "../components/sections/Breadcrumbs";
import Statistics from "../components/Statistics";
import Table from "../components/Table";
import { RFQscols } from "../utils/columns";
import { useModal } from "../hooks/useModal";
import { useForm } from "../hooks/useForm";
import useRFQs from "../hooks/Data/useRFQs";
import Control from "../components/Control";
import RFQForm from "../components/reusableforms/RFQForm";
import useSettings from "../hooks/useSettings";
import { useEffect } from "react";
import useSuppliers from "../hooks/Data/useSuppliers";
import useWarehouses from "../hooks/Data/useWarehouses";
import useProducts from "../hooks/Data/useProducts";
import {rfqSchema} from '../utils/validator'

function RFQs() {
  const { i18n } = useTranslation();
  const navigate = useNavigate();
  const { rowsPerPage, handleRowsChange } = useSettings();
  const { isOpen, modalMode, modalData, openModal, closeModal } = useModal();
  const location = useLocation();

  const { rfqs, total, initialValues, handleSubmit, addItem } = useRFQs({
    modalMode,
    modalData,
    closeModal,
    i18n,
  });

  useEffect(() => {
    if (location.state?.openAdd) {
      openModal("add");
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.state, location.pathname, openModal, navigate]);

  const { supplieroptions } = useSuppliers({ i18n });

  const { warehouseoptions } = useWarehouses({ i18n });

  const { productoptions } = useProducts({ i18n });

  const { formikProps } = useForm({
    onSubmit: handleSubmit,
    initialValues,
    validationSchema : rfqSchema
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
          onView={(row) => navigate(`/purchase-rfqs/${row.batch_number}`)}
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
