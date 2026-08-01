import useSettings from "../hooks/useSettings";
import { Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { useTableExport } from "../hooks/useTableExport";

import Breadcrumbs from "../components/sections/Breadcrumbs";
import Statistics from "../components/Statistics";
import Control from "../components/Control";
import Table from "../components/Table";
import Confirm from "../components/Confirm";

import { categorycols } from "../utils/columns";
import { useModal } from "../hooks/useModal";
import { useForm } from "../hooks/useForm";
import useCategories from "../hooks/Data/useCategories";
import CategoryForm from "../components/reusableforms/CateogriesForm";
import notify from "../utils/toastr";

import {departmentSchema} from '../utils/validator'



function Categories() {
  const { i18n } = useTranslation();
  const navigate = useNavigate();

  const { rowsPerPage, handleRowsChange } = useSettings();

  const { isOpen, modalMode, modalData, openModal, closeModal } = useModal();

  const {
    total,
    filterKey,
    handleFilterChange,
    search,
    setSearch,
    filteredData,
    initialValues,
    handleSubmit,
    addItem,
    options,
    confirmOpen,
    handleDelete,
    closeConfirm,
    confirm,
  } = useCategories({ modalMode, modalData, closeModal, i18n });

  const { formikProps } = useForm({
    onSubmit: handleSubmit,
    initialValues,
    validationSchema: departmentSchema,
  });
  const exportcolumns = categorycols?.filter((e) => e.export != false);

  const { exportExcel, exportPDF } = useTableExport({
    fileName: "transactions",
    header: {
      logo: "/logo.png",
      title: "Categories Report",
    },
    sections: [
      {
        type: "table",
        columns: exportcolumns,
        data: filteredData ?? [],
      },
    ],
    notify: notify,
  });
  return (
    <>
      <Breadcrumbs title={"Categories"} />
      <div className="mt-14 flex flex-col gap-y-6 md:ms-18 ">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <Statistics
            items={[
              {
                icon: Users,
                title: total,
                description: "Total Categories",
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
          setRowsPerPage={handleRowsChange}
          search={search}
          setSearch={setSearch}
          onClickPostfix={() => console.log("Postfix Clicked")}
          exportExcel={() => exportExcel()}
          exportPdf={() => exportPDF()}
          onAdd={() => openModal("add")}
          title="Add Category"
        />
        <div className="">
          <Table
            columns={categorycols}
            data={filteredData ?? []}
            rowsPerPage={rowsPerPage}
            actions={{ showView: true, showEdit: true, showDelete: true }}
            onView={(row) => navigate(`/categories/${row.id}/products`)}
            onEdit={(item) => openModal("edit", item)}
            onDelete={(row) => handleDelete(row)}
          />
        </div>
      </div>

      <CategoryForm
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

export default Categories;
