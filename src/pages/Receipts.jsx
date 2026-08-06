import { Users } from "lucide-react";
import {  useNavigate, useParams } from "react-router-dom";
import usePurchaseReceipts from "../hooks/Data/usePurchaseReceipts";
import { useModal } from "../hooks/useModal";
import { useTranslation } from "react-i18next";

import { purchaseReceiptCols } from "../utils/columns";
import { useForm } from "../hooks/useForm";
import Table from "../components/Table";
import usePersisted from "../hooks/usePersisted";
import Control from "../components/Control";
import Breadcrumbs from "../components/sections/Breadcrumbs";
import Statistics from "../components/Statistics";
import PurchaseReceiptForm from "../components/reusableforms/PurchaseReceiptForm";
import {rfqreceiptSchema} from '../utils/validator'

function Receipts() {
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
  } = usePurchaseReceipts({ modalData, closeModal, i18n, id });

  


  const { formikProps } = useForm({
    onSubmit: handleSubmit,
    initialValues,
    validationSchema: rfqreceiptSchema,
  });


   
 

  return (
    <>
      <Breadcrumbs title={"Purchase Receipts"} />
      <div className="mt-14 flex flex-col gap-y-6 md:ms-18 ">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <Statistics
            items={[
              {
                icon: Users,
                title: total,
                description: "Total Receipts",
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
          title="Add Purchase Receipt"
          withAdd={status != "received"}
        />

        <div className="">
          <Table
            columns={purchaseReceiptCols}
            data={filteredData ?? []}
            rowsPerPage={rowsPerPage}
            actions={{ showView: true , showEdit : false , showDelete : false  }}
            onView={(row) => navigate(`${row.id} `)  }
          />
        </div>

        <PurchaseReceiptForm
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

export default Receipts;
