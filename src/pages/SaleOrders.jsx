import { Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import Breadcrumbs from "../components/sections/Breadcrumbs";
import Statistics from "../components/Statistics";
import Control from "../components/Control";
import Table from "../components/Table";
import { saleOrderCols } from "../utils/columns";
import { useModal } from "../hooks/useModal";
import useSaleOrders from "../hooks/Data/useSaleOrders";
import useSettings from "../hooks/useSettings";

function SaleOrders() {
  const { i18n } = useTranslation();
  const navigate = useNavigate();

  const { rowsPerPage, handleRowsChange } = useSettings();

  const { modalMode, modalData, closeModal } = useModal();

  const { total, search, setSearch, filteredData, updateStatus } =
    useSaleOrders({ modalMode, modalData, closeModal, i18n });

  return (
    <>
      <Breadcrumbs title={"Sale Orders"} />
      <div className="mt-14 flex flex-col gap-y-6 md:ms-18 ">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <Statistics
            items={[
              {
                icon: Users,
                title: total,
                description: "Total Sale Orders",
                type: "info",
              },
            ]}
          />
        </div>

        <Control
          search={search}
          setSearch={setSearch}
          onClickPostfix={() => console.log("Postfix Clicked")}
          exportExcel={() => console.log("exported")}
          exportPdf={() => console.log("pdf version")}
          filterable={true}
          selectedLabel=" Filter :"
          withAdd={false}
          rowsPerPage={rowsPerPage}
          setRowsPerPage={handleRowsChange}
        />

        <div className="">
          <Table
            columns={saleOrderCols}
            data={filteredData ?? []}
            rowsPerPage={rowsPerPage}
            actions={{ showView: true, showEdit: false, showDelete: false }}
            onView={(row) => navigate(`/sale-orders/${row.id}/items`)}
            meta={{
              onConfirm(order) {
                updateStatus(order.id, "confirmed");
              },

              onApprove(order) {
                updateStatus(order.id, "processing");
              },

              onShip(order) {
                updateStatus(order.id, "shipped");
              },

              onComplete(order) {
                updateStatus(order.id, "completed");
              },

              onShipments(order) {
                navigate(`/sale-orders/${order.id}/shipments`);
              },

              onInvoices(order) {
                navigate(`/sale-orders/${order.id}/invoices`);
              },

              onDelete(order) {
                updateStatus(order.id, "cancelled");
              },

              onCancel(order) {
                updateStatus(order.id, "cancelled");
              },
              onRe_Order(order) {
                updateStatus(order.id, "confirmed");
              },
              onReasons() {
                // open reason modal
              },
            }}
          />
        </div>
      </div>
    </>
  );
}

export default SaleOrders;
