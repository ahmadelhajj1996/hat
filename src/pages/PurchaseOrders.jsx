import { Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import Breadcrumbs from "../components/sections/Breadcrumbs";
import Statistics from "../components/Statistics";
import Control from "../components/Control";
import Table from "../components/Table";
import { purchaseOrderCols } from "../utils/columns";
import usePurchaseOrders from "../hooks/Data/usePurchaseOrders";
import useSettings from "../hooks/useSettings";
 



function PurchaseOrders() {
  const { i18n } = useTranslation();
  const navigate = useNavigate();
  const { rowsPerPage, handleRowsChange } = useSettings();

  

  const {
    total,
    search,
    setSearch,
    filteredData,
     updateStatus,
   } = usePurchaseOrders({  i18n });

 

  return (
    <>
      <Breadcrumbs title={"Purchase Orders"} />
      <div className="mt-14 flex flex-col gap-y-6 md:ms-18 ">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <Statistics
            items={[
              {
                icon: Users,
                title: total,
                description: "Total Purchase Orders",
                type: "info",
              },
            ]}
          />
        </div>

        <Control
          rowsPerPage={rowsPerPage}
          setRowsPerPage={handleRowsChange}
          search={search}
          setSearch={setSearch}
          onClickPostfix={() => console.log("Postfix Clicked")}
          exportExcel={() => console.log("exported")}
          exportPdf={() => console.log("pdf version")}
          withAdd={false}
          filterable={true}
          selectedLabel=" Filter :"
        />
 
          <Table
            columns={purchaseOrderCols}
            data={filteredData ?? []}
            rowsPerPage={rowsPerPage}
            actions={{ showView: true, showEdit: false, showDelete: false }}
            onView={(row) => navigate(`/purchase-orders/${row.id}/items`)}
            meta={{
              onConfirm(order) {
                console.log("clicked successfully confirm ... ", order.id);
                updateStatus(order.id, "pending");
              },

              onApprove(order) {
                console.log("clicked successfully approve ... ", order.id);

                updateStatus(order.id, "approved");
              },
              
              onCancel(order) {
                console.log("clicked successfully cancel ... ", order.id);

                updateStatus(order.id, "cancelled");
              },

              onReceipts(order) {
                navigate(`/purchase-orders/${order.id}/receipts`);
              },

              onInvoices(order) {
                navigate(`/purchase-orders/${order.id}/invoices`);
              },



              onDelete(order) {
                console.log("clicked successfully delete ... ", order.id);
                updateStatus(order.id, "deleted");
              },
            }}
          />
        </div>
 

 
    </>
  );
}

export default PurchaseOrders;
