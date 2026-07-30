import { Users } from "lucide-react";
import { useParams } from "react-router-dom";
import usePurchaseReceiptItems from "../hooks/Data/usePurchaseReceiptItems";
import Table from "../components/Table";
import Breadcrumbs from "../components/sections/Breadcrumbs";
import Statistics from "../components/Statistics";
import Control from "../components/Control";
import usePersisted from "../hooks/usePersisted";

import { purchaseReceiptItemCols } from "../utils/columns";


function Receipt() {

  const {receipt_id} =  useParams()

  const [rowsPerPage, setRowsPerPage] = usePersisted("rows_per_page", 5);

  const { total, search, setSearch, filteredData } = usePurchaseReceiptItems({
    receipt_id
  });


  console.log("" , filteredData);
  

  return (
    <>
      <Breadcrumbs title={"Receipt Items"} />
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
          setRowsPerPage={setRowsPerPage}
          onClickPostfix={() => console.log("Postfix Clicked")}
          exportExcel={() => console.log("exported")}
          exportPdf={() => console.log("pdf version")}
          withAdd={false}
        />

        <div className="">
          <Table
            columns={purchaseReceiptItemCols}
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


export default Receipt
