import { Users } from "lucide-react";
import {  useNavigate, useParams } from "react-router-dom";
import useSaleShipments from "../hooks/Data/useSaleShipments";
import { useModal } from "../hooks/useModal";
import { useTranslation } from "react-i18next";

import { saleShipmentCols } from "../utils/columns";
import { useForm } from "../hooks/useForm";
import Table from "../components/Table";
import usePersisted from "../hooks/usePersisted";
import Control from "../components/Control";
import Breadcrumbs from "../components/sections/Breadcrumbs";
import Statistics from "../components/Statistics";
import SaleShipmentForm from "../components/reusableforms/SaleShipmentForm";

function Shipments() {
  const { i18n } = useTranslation();
  const { id } = useParams();
  const navigate =   useNavigate()
  const [rowsPerPage, setRowsPerPage] = usePersisted("rowsperpage", 5);

  const { isOpen, modalMode, modalData, openModal, closeModal } = useModal();

  const {
    total,
    addItem,
    search,
    setSearch,
    filteredData,
    initialValues,
    handleSubmit,
    status 
  } = useSaleShipments({ modalData, closeModal, i18n, id });



  const { formikProps } = useForm({
    onSubmit: handleSubmit,
    initialValues,
    // validationSchema: categorySchema,
  });


   
 

  return (
    <>
      <Breadcrumbs title={"Sale Shipments"} />
      <div className="mt-14 flex flex-col gap-y-6 md:ms-18 ">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <Statistics
            items={[
              {
                icon: Users,
                title: total,
                description: "Total Shipments",
                type: "info",
              },
            ]}
          />
        </div>

        <Control
          rowsPerPage={rowsPerPage}
          setRowsPerPage={setRowsPerPage}
          search={search}
          setSearch={setSearch}
          onClickPostfix={() => console.log("Postfix Clicked")}
          exportExcel={() => console.log("exported")}
          exportPdf={() => console.log("pdf version")}
          onAdd={() =>
            openModal("add")
          }
          title="Add Sale Shipment"
          withAdd={status != "shipped"}
        />

        <div className="">
          <Table
            columns={saleShipmentCols}
            data={filteredData ?? []}
            rowsPerPage={rowsPerPage}
            actions={{ showView: true , showEdit : false , showDelete : false  }}
            onView={(row) => navigate(`${row.id}`)  }
          />
        </div>

        <SaleShipmentForm
          isOpen={isOpen}
          onClose={closeModal}
          modalMode={modalMode}
          formikProps={formikProps}
          isLoading={addItem.isPending}
        />
      </div>
    </>
  );
}

export default Shipments
