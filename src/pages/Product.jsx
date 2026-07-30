import { useState } from "react";
import { Users } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import Breadcrumbs from "../components/sections/Breadcrumbs";
import Statistics from "../components/Statistics";
import Control from "../components/Control";
import Table from "../components/Table";
import { productinventorycols } from "../utils/columns";

import useProductInventory from "../hooks/Data/useProductInventory";

function Product() {
  const {id} =  useParams()
  const navigate = useNavigate();
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const { total, search, setSearch, filteredData } =
    useProductInventory({ id });

    console.log("" , filteredData);
    

  return (
    <>
      <Breadcrumbs title={"Inventory"} />
      <div className="mt-14 flex flex-col gap-y-6 md:ms-18 ">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <Statistics
            items={[
              {
                icon: Users,
                title: total,
                description: "Warehouses Inc.",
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
          exportExcel={() => console.log("exported")}
          exportPdf={() => console.log("pdf version")}
          withAdd={false}
        />
        <div className="">
          <Table
            columns={productinventorycols}
            data={filteredData ?? []}
            rowsPerPage={rowsPerPage}
            actions={{ showView: true, showEdit: true, showDelete: true }}
            onView={(row) => navigate(`/warehouses/${row.id}/inventory`)}
          />
        </div>
      </div>
    </>
  );

}

export default Product;
