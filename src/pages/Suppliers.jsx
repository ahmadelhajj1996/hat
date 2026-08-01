import { useEffect, useState } from "react";
import { Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigate } from "react-router-dom";

import Breadcrumbs from "../components/sections/Breadcrumbs";
import Statistics from "../components/Statistics";
import Control from "../components/Control";
import Table from "../components/Table";
import Confirm from "../components/Confirm";

import { supplierscols } from "../utils/columns";
import { useModal } from "../hooks/useModal";
import { useForm } from "../hooks/useForm";
import useSuppliers from "../hooks/Data/useSuppliers";
import SupplierForm from "../components/reusableforms/SupplierForm";
import { useParams } from "react-router-dom";
import {supplierSchema} from '../utils/validator'
function Suppliers() {
  const { id } = useParams();
  const { i18n } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation()
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const { isOpen, modalMode, modalData, openModal, closeModal } = useModal();

  useEffect(() => {
    if (location.state?.openAdd) {
      openModal("add");
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.state, location.pathname, navigate, openModal]);



  const {
    total,
    search,
    setSearch,
    filteredData,
    initialValues,
    handleSubmit,
    addItem,
    confirmOpen,
    handleDelete,
    closeConfirm,
    confirm,
    statusOptions,
  } = useSuppliers({ modalMode, modalData, closeModal, i18n, id });

   

  const { formikProps } = useForm({
    onSubmit: handleSubmit,
    initialValues,
    validationSchema: supplierSchema
  });

  return (
    <>
      <Breadcrumbs title={"Suppliers"} />
      <div className="mt-14 flex flex-col gap-y-6 md:ms-18 ">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <Statistics
            items={[
              {
                icon: Users,
                title: total,
                description: "Total Suppliers",
                type: "info",
              },
            ]}
          />
        </div>

        <Control
          // selectedLabel=" Filter Active : "
          // selected={filterKey}
          // setSelected={handleFilterChange}
          // options={options}
          rowsPerPage={rowsPerPage}
          search={search}
          setSearch={setSearch}
          setRowsPerPage={setRowsPerPage}
          onClickPostfix={() => console.log("Postfix Clicked")}
          exportExcel={() => console.log("exported")}
          exportPdf={() => console.log("pdf version")}
          onAdd={() => openModal("add")}
          title="Add Supplier"
        />

        <div className="">
          <Table
            columns={supplierscols}
            data={filteredData ?? []}
            rowsPerPage={rowsPerPage}
            actions={{ showView: true, showEdit: true, showDelete: true }}
            onView={(row) => navigate(`${row.id}`)}
            onEdit={(item) => openModal("edit", item)}
            onDelete={(row) => handleDelete(row)}
          />
        </div>
      </div>

      <SupplierForm
        isOpen={isOpen}
        onClose={closeModal}
        modalMode={modalMode}
        options={statusOptions}
        formikProps={formikProps}
        isLoading={addItem.isPending}
      />

      <Confirm
        isOpen={confirmOpen}
        title={"?"}
        note="You cant retreive this item!."
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={confirm}
        onClose={closeConfirm}
        className=" bg-rose-500 hover:bg-rose-600"
      />
    </>
  );
}

export default Suppliers
