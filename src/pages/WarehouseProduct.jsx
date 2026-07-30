import { Users, Warehouse } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import Breadcrumbs from "../components/sections/Breadcrumbs";
import Statistics from "../components/Statistics";
import Control from "../components/Control";
import Table from "../components/Table";

import { inventorytransactioncols } from "../utils/columns";

import useWarehouseProduct from "../hooks/Data/useWarehouseProduct";
import { useTranslation } from "react-i18next";
import usePersisted from "../hooks/usePersisted";
import { useTableExport } from "../hooks/useTableExport";
import notify from "../utils/toastr";

function WarehouseProduct() {
  const { id, product_id } = useParams();

  const navigate = useNavigate();

  const [rowsPerPage, setRowsPerPage] = usePersisted(5);

  const { i18n } = useTranslation();

  const { total, warehouse, product, search, setSearch, filteredData } =
    useWarehouseProduct({
      i18n,
      id,
      product_id,
    });

  const { exportExcel, exportPDF } = useTableExport({
    fileName: "transactions",
    header: {
      logo: "/logo.png",
      title: "Transaction Report",
      subtitle: [
        `Transactions for ${product}`,
        ` ${warehouse}`,
        // `Generated: ${formatDate()}`,
      ],
    },
    sections: [
      {
        type: "table",
        columns: inventorytransactioncols,
        data: filteredData,
      },
    ],
    notify : notify,
  });

  return (
    <>
      <Breadcrumbs title={"Inventory Transactions"} />
      <div className="mt-14 flex flex-col gap-y-6 md:ms-18 ">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <Statistics
            items={[
              {
                icon: Users,
                title: total,
                description: "Transactions No.",
                type: "info",
              },
              {
                icon: Warehouse,
                title: warehouse,
                description: "warehouse",
                type: "info",
              },
              {
                icon: Warehouse,
                title: product,
                description: "product",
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
          exportExcel={() => {exportExcel()}}
          exportPdf={() => exportPDF()}
          withAdd={false}
        />
        <div className="">
          <Table
            columns={inventorytransactioncols}
            data={filteredData ?? []}
            rowsPerPage={rowsPerPage}
            actions={{ showView: true, showEdit: false, showDelete: false }}
            onView={(row) => navigate(`/warehouses/${id}/inventory/${row.id}`)}
          />
        </div>
      </div>
    </>
  );
}

export default WarehouseProduct;
