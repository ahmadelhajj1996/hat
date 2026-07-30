import { Users } from "lucide-react";
import { useParams } from "react-router-dom";
import useSaleOrderItems   from "../hooks/Data/useSaleOrderItems";
import Table from "../components/Table";
import Breadcrumbs from "../components/sections/Breadcrumbs";
import Statistics from "../components/Statistics";
import Control from "../components/Control";
import usePersisted from "../hooks/usePersisted";

import { purchaseOrderItemCols } from "../utils/columns";
import useSettings from "../hooks/useSettings";

function SaleOrder() {
  const { id } = useParams();

  const { rowsPerPage, handleRowsChange } = useSettings();
  

  const { total, search, setSearch, filteredData } = useSaleOrderItems({
    id,
  });

  return (
    <>
      <Breadcrumbs title={"Order Items"} />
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
            ]}
          />
        </div>
        <Control
          selectedLabel=" Filter Active : "
          search={search}
          setSearch={setSearch}
          rowsPerPage={rowsPerPage}
          setRowsPerPage={handleRowsChange}
          onClickPostfix={() => console.log("Postfix Clicked")}
          exportExcel={() => console.log("exported")}
          exportPdf={() => console.log("pdf version")}
          withAdd={false}
        />

        <div className="">
          <Table
            columns={purchaseOrderItemCols}
            data={filteredData ?? []}
            rowsPerPage={5}
            actions={{ showView: true, showEdit: true, showDelete: true }}
            onView={(row) => console.log("", row.id)}
            // onEdit={(item) => openModal("edit", item)}
            // onDelete={(row) => handleDelete(row)}
          />
        </div>
      </div>
    </>
  );
}

export default SaleOrder
