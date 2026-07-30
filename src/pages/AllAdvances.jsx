import useAdvances from "../hooks/Data/useAdvances";
import { Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import Breadcrumbs from "../components/sections/Breadcrumbs";
import Statistics from "../components/Statistics";
import Control from "../components/Control";
import Table from "../components/Table";

import { alladvancecols } from "../utils/columns";
import { useModal } from "../hooks/useModal";
import useSettings from "../hooks/useSettings";

function AllAdvances() {
  const { i18n } = useTranslation();
  const navigate = useNavigate();
    const { rowsPerPage, handleRowsChange } = useSettings();
    
  const { modalMode, modalData, closeModal } = useModal();

  const { alltotal, handleFilterChange, search, setSearch, filteredData } =
    useAdvances({ modalMode, modalData, closeModal, i18n });

  return (
    <>
      <Breadcrumbs title={"Advances"} />
      <div className="mt-14 flex flex-col gap-y-6 md:ms-18 ">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <Statistics
            items={[
              {
                icon: Users,
                title: alltotal,
                description: "Total Advances",
                type: "info",
              },
            ]}
          />
        </div>

        <Control
          selectedLabel=" Filter Active : "
          setSelected={handleFilterChange}
          rowsPerPage={rowsPerPage}
          search={search}
          setSearch={setSearch}
          setRowsPerPage={handleRowsChange}
          onClickPostfix={() => console.log("Postfix Clicked")}
          exportExcel={() => console.log("exported")}
          exportPdf={() => console.log("pdf version")}
          withAdd={false}
        />

        <div className="">
          <Table
            columns={alladvancecols}
            data={filteredData ?? []}
            rowsPerPage={rowsPerPage}
            actions={{ showView: true, showEdit: true, showDelete: true }}
            onView={(row) => navigate(`/categories/${row.id}/products`)}
          />
        </div>
      </div>
    </>
  );
}

export default AllAdvances;
