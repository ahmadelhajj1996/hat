import Modal from "../Modal";
import {customerquotationcols} from '../../utils/columns'
import Table from "../Table";
export default function QuotationView({ isOpen, confirm ,  close, data }) {
  
  console.log("", data);



  return (
    <Modal
      isOpen={isOpen}
      title={"Quotation Details "}
      showActions={true}
      data
      confirmText = "Ok"
      backText = "Cancel"
      onConfirm={close}
      onClose={close}
    >
        
      <Table
        columns={customerquotationcols}
        data={data?.items ?? []}
        rowsPerPage={5}
      />

    </Modal>
  );
}
