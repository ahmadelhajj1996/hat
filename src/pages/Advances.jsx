import { DollarSign, Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import Breadcrumbs from "../components/sections/Breadcrumbs";
import Statistics from "../components/Statistics";
import Control from "../components/Control";
import Table from "../components/Table";
import Confirm from "../components/Confirm";
import { advancecols } from "../utils/columns";
import { useModal } from "../hooks/useModal";
import { useForm } from "../hooks/useForm";
import useAdvances from "../hooks/Data/useAdvances";
import { useNavigate, useParams } from "react-router-dom";
import AdvancesForm from "../components/reusableforms/AdvancesForm";
import useSettings from "../hooks/useSettings";
import { advanceSchema } from "../utils/validator";

function Advances() {
  
  const navigate = useNavigate();
  const { id } = useParams();
  const { i18n } = useTranslation();
  const { rowsPerPage, handleRowsChange } = useSettings();
  const { isOpen, modalMode, modalData, openModal, closeModal } = useModal();

  const {
    search,
    setSearch,
    filteredData,
    total,
    total_paid_this_month,
    salary,
    employee,
    initialValues,
    addItem,
    handleSubmit,
    confirmOpen,
    closeConfirm,
    confirm,
    statusOptions,
    updateStatus,
  } = useAdvances({ modalMode, modalData, closeModal, i18n, id });

  console.log("", filteredData);

  const { formikProps } = useForm({
    onSubmit: handleSubmit,
    initialValues,
    validationSchema: advanceSchema
  });

  return (
    <>
      <Breadcrumbs title={"Advances"} />
      <div className="mt-14 flex flex-col gap-y-6 md:ms-18 ">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <Statistics
            items={[
              {
                icon: Users,
                title: employee,
                description: "Employee",
                type: "info",
              },
              {
                icon: Users,
                title: total,
                description: "Total Advances",
                type: "info",
              },
              {
                icon: DollarSign,
                title: `${salary} AED`,
                description: "Salary",
                type: "info",
              },
              {
                icon: Users,
                title: `${total_paid_this_month} AED`,
                description: "Sum (this month)",
                type: "info",
              },
            ]}
          />
        </div>
        <Control
          selectedLabel=" Filter Active : "
          rowsPerPage={rowsPerPage}
          search={search}
          setSearch={setSearch}
          setRowsPerPage={handleRowsChange}
          onClickPostfix={() => console.log("Postfix Clicked")}
          exportExcel={() => console.log("exported")}
          exportPdf={() => console.log("pdf version")}
          onAdd={() => openModal("add")}
          title="Add  Advance "
        />

        <div className="">
          <Table
            columns={advancecols}
            data={filteredData ?? []}
            rowsPerPage={rowsPerPage}
            actions={{ showView: true, showEdit: true, showDelete: true }}
            onView={(row) => navigate(`/products/${row.id}/inventory`)}
            onEdit={(item) => openModal("edit", item)}
            meta={{
              onApproved(row) {
                console.log("clicked successfully confirm ... ", row.id);
                updateStatus(row.id, "approved");
              },
              onReject(row) {
                console.log("clicked successfully confirm ... ");
                updateStatus(row.id, "rejected");
              },
              onCancel(row) {
                console.log("clicked successfully confirm ... ");
                updateStatus(row.id, "cancelled");
              },
              onPaid(row) {
                console.log("clicked successfully confirm ... ");
                updateStatus(row.id, "paid");
              },
            }}
          />
        </div>
      </div>

      <AdvancesForm
        isOpen={isOpen}
        onClose={closeModal}
        modalMode={modalMode}
        formikProps={formikProps}
        isLoading={addItem.isPending}
        options={statusOptions}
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

export default Advances;
