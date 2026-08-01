import { Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import Breadcrumbs from "../components/sections/Breadcrumbs";
import Statistics from "../components/Statistics";
import Control from "../components/Control";
import Table from "../components/Table";
import Confirm from "../components/Confirm";
import { careercols } from "../utils/columns";
import { useModal } from "../hooks/useModal";
import { useForm } from "../hooks/useForm";
import useCareers from "../hooks/Data/useCareers";
import CareersForm from "../components/reusableforms/CareersForm";
import { useNavigate, useParams } from "react-router-dom";
import useSettings from "../hooks/useSettings";
import { careerSchema } from "../utils/validator";

function Careers() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { i18n } = useTranslation();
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
    statusOptions,
  } = useCareers({ modalMode, modalData, closeModal, i18n, id });

  const { formikProps } = useForm({
    onSubmit: handleSubmit,
    initialValues,
    validationSchema: careerSchema,
  });

  return (
    <>
      <Breadcrumbs title={"Careers"} />
      <div className="mt-14 flex flex-col gap-y-6 md:ms-18 ">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <Statistics
            items={[
              {
                icon: Users,
                title: total,
                description: "Total Careers",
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
          setRowsPerPage={handleRowsChange}
          onClickPostfix={() => console.log("Postfix Clicked")}
          exportExcel={() => console.log("exported")}
          exportPdf={() => console.log("pdf version")}
          onAdd={() => openModal("add")}
          title="Add  Career "
        />

        <div className="">
          <Table
            columns={careercols}
            data={filteredData ?? []}
            rowsPerPage={rowsPerPage}
            actions={{ showView: true, showEdit: true, showDelete: true }}
            onView={(row) => navigate(`/products/${row.id}/inventory`)}
            onEdit={(item) => openModal("edit", item)}
            onDelete={(row) => handleDelete(row)}
          />
        </div>
      </div>

      <CareersForm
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

export default Careers;
