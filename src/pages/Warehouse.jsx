import { useState } from "react";
import { Users, Warehouse as WarehouseIcon } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import Breadcrumbs from "../components/sections/Breadcrumbs";
import Statistics from "../components/Statistics";
import Control from "../components/Control";
import Table from "../components/Table";
import { warehouseinventorycols } from "../utils/columns";

import useWarehouse from "../hooks/Data/useWarehouse";
import { useTranslation } from "react-i18next";
import { useTableExport } from "../hooks/useTableExport";

function Warehouse() {
  const { i18n } = useTranslation();
  const { id } = useParams();

  const navigate = useNavigate();
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const { total, warehouse, search, setSearch, filteredData } = useWarehouse({
    i18n,
    id,
  });

  const exportcolumns = warehouseinventorycols?.filter(
    (e) => e.export != false,
  );

  const { exportExcel, exportPDF } = useTableExport({
    fileName: "transactions",
    header: {
      logo: "/logo.png",
      title: `${warehouse} Inventory Report `,
      // subtitle: [
      //   `products in the warehouse ${warehouse}`,
      // ],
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
      <Breadcrumbs title={"Warehouse Inventory"} />
      <div className="mt-14 flex flex-col gap-y-6 md:ms-18 ">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <Statistics
            items={[
              {
                icon: WarehouseIcon,
                title: warehouse,
                description: "Warehouse",
                type: "info",
              },
              {
                icon: Users,
                title: total,
                description: "Products in.",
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
          withAdd={false}
        />
        <div className="">
          <Table
            columns={warehouseinventorycols}
            data={filteredData ?? []}
            rowsPerPage={rowsPerPage}
            actions={{ showView: true, showEdit: false, showDelete: false }}
            onView={(row) =>
              navigate(`/warehouses/${id}/inventory/${row.product_id}`)
            }
          />
        </div>
      </div>
    </>
  );
}

export default Warehouse;
