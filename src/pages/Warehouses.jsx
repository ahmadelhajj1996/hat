import { useState } from "react";
import { Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import Breadcrumbs from "../components/sections/Breadcrumbs";
import Statistics from "../components/Statistics";
import Control from "../components/Control";
import Table from "../components/Table";
import Confirm from "../components/Confirm";
import { warehousecols } from "../utils/columns";
import { useModal } from "../hooks/useModal";
import { useForm } from "../hooks/useForm";
import useWarehouses from "../hooks/Data/useWarehouses";

import WarehouseForm from "../components/reusableforms/WarehouseForm";
import { useTableExport } from "../hooks/useTableExport";
import {warehouseSchema} from '../utils/validator'

function Warehouses() {
  const { i18n } = useTranslation();
  const navigate = useNavigate();
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const { isOpen, modalMode, modalData, openModal, closeModal } = useModal();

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
  } = useWarehouses({ modalMode, modalData, closeModal, i18n });

  const { formikProps } = useForm({
    onSubmit: handleSubmit,
    initialValues,
    validationSchema: warehouseSchema
  });

  const exportcolumns = warehousecols?.filter((e) => e.export != false);

  const { exportExcel, exportPDF } = useTableExport({
    fileName: "transactions",
    header: {
      logo: "/logo.png",
      title: "Warehouses Report",
    },

    sections: [
      {
        type: "table",
        columns: exportcolumns,
        data: filteredData ?? [],
      },
    ],
  });

  return (
    <>
      <Breadcrumbs title={"Warehouses"} />
      <div className="mt-14 flex flex-col gap-y-6 md:ms-18 ">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <Statistics
            items={[
              {
                icon: Users,
                title: total,
                description: "Total Warehouses",
                type: "info",
              },
            ]}
          />
        </div>

        <Control
          rowsPerPage={rowsPerPage}
          search={search}
          setSearch={setSearch}
          setRowsPerPage={setRowsPerPage}
          onClickPostfix={() => console.log("Postfix Clicked")}
          exportExcel={exportExcel}
          exportPdf={exportPDF}
          onAdd={() => openModal("add")}
          title="Add Warehouse"
        />
        <div className="">
          <Table
            columns={warehousecols}
            data={filteredData ?? []}
            rowsPerPage={rowsPerPage}
            actions={{ showView: true, showEdit: true, showDelete: true }}
            onView={(row) => navigate(`/warehouses/${row.id}/inventory`)}
            onEdit={(item) => openModal("edit", item)}
            onDelete={(row) => handleDelete(row)}
          />
        </div>
      </div>

      <WarehouseForm
        isOpen={isOpen}
        onClose={closeModal}
        modalMode={modalMode}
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

export default Warehouses;
