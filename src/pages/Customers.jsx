import { useState } from "react";
import { Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import Breadcrumbs from "../components/sections/Breadcrumbs";
import Statistics from "../components/Statistics";
import Control from "../components/Control";
import Table from "../components/Table";
import { customercols } from "../utils/columns";
import { useModal } from "../hooks/useModal";
import useCustomers from "../hooks/Data/useCustomers";

function Customers() {
  const { i18n } = useTranslation();
  const navigate = useNavigate();
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const { modalMode, modalData, openModal, closeModal } = useModal();

  const { total, search, setSearch, filteredData, handleDelete } = useCustomers(
    { modalMode, modalData, closeModal, i18n },
  );

  return (
    <>
      <Breadcrumbs title={"Customers"} />
      <div className="mt-14 flex flex-col gap-y-6 md:ms-18 ">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <Statistics
            items={[
              {
                icon: Users,
                title: total,
                description: "Total Customers",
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
          setRowsPerPage={setRowsPerPage}
          onClickPostfix={() => console.log("Postfix Clicked")}
          exportExcel={() => console.log("exported")}
          exportPdf={() => console.log("pdf version")}
          withAdd={false}
        />
        <div className="">
          <Table
            columns={customercols}
            data={filteredData ?? []}
            rowsPerPage={rowsPerPage}
            actions={{ showView: true, showEdit: false, showDelete: false }}
            onView={(row) => navigate(`/customers/${row.id}`)}
            onEdit={(item) => openModal("edit", item)}
            onDelete={(row) => handleDelete(row)}
          />
        </div>
      </div>
    </>
  );
}

export default Customers;
