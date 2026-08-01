import { useState } from "react";
import { Tags, Users } from "lucide-react";
import { useTranslation } from "react-i18next";
// import { useNavigate } from "react-router-dom";

import Breadcrumbs from "../components/sections/Breadcrumbs";
import Statistics from "../components/Statistics";
import Control from "../components/Control";
import Table from "../components/Table";
import Confirm from "../components/Confirm";

import { productscols } from "../utils/columns";
import { useModal } from "../hooks/useModal";
import { useForm } from "../hooks/useForm";
import useProducts from "../hooks/Data/useProducts";
import ProductForm from "../components/reusableforms/ProductsForm";
import { useNavigate, useParams } from "react-router-dom";
import { useTableExport } from "../hooks/useTableExport";
import {productsSchema} from '../utils/validator'

function Products() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { i18n } = useTranslation();
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const { isOpen, modalMode, modalData, openModal, closeModal } = useModal();

  const {
    total,
    category,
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
    statusOptions,
  } = useProducts({ modalMode, modalData, closeModal, i18n, id });

  const { formikProps } = useForm({
    onSubmit: handleSubmit,
    initialValues,
    validationSchema: productsSchema,
  });

  const exportcolumns = productscols?.filter((e) => e.export != false);

  const { exportExcel, exportPDF } = useTableExport({
    fileName: "transactions",
    header: {
      logo: "/logo.png",
      title: "Products Report",
      subtitle: [
        `product of the category ${category}`,
        // `Generated: ${formatDate()}`,
      ],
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
      <Breadcrumbs title={"Products"} />
      <div className="mt-14 flex flex-col gap-y-6 md:ms-18 ">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <Statistics
            items={[
              {
                icon: Users,
                title: total,
                description: "Total Products",
                type: "info",
              },
              {
                icon: Tags,
                title: category,
                description: "Category",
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
          exportExcel={() => exportExcel()}
          exportPdf={() => exportPDF()}
          onAdd={() => openModal("add")}
          title="Add Product"
        />

        <div className="">
          <Table
            columns={productscols}
            data={filteredData ?? []}
            rowsPerPage={rowsPerPage}
            actions={{ showView: true, showEdit: true, showDelete: true }}
            onView={(row) => navigate(`/products/${row.id}/inventory`)}
             onEdit={(item) => openModal("edit", item)}
            onDelete={(row) => handleDelete(row)}
          />
        </div>
      </div>

      <ProductForm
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

export default Products;
