import { Formik, Form } from "formik";
import {
  Code,
  Home,
  Mail,
  Notebook,
  PersonStanding,
  Phone,
} from "lucide-react";

import Modal from "../Modal";
import FormikInput from "../forms/FormikInput";
import FormikToggle from "../forms/FormikToggle";

export default function SupplierForm({
  isOpen,
  onClose,
  modalMode,
  formikProps,
  isLoading,
}) {
  return (
    <Formik {...formikProps} enableReinitialize={true}>
      {({ submitForm, isSubmitting }) => (
        <Modal
          isOpen={isOpen}
          onClose={onClose}
          title={modalMode === "add" ? "Add Supplier" : "Edit Supplier"}
          showFooter={true}
          onConfirm={submitForm}
          isConfirmLoading={isSubmitting || isLoading}
        >
          <Form className="grid md:grid-cols-2  gap-6">
            <FormikInput
              name="name"
              label="Name:"
              placeholder=""
              prefix={<PersonStanding size={18} color="gray" />}
              className="field"
            />
            <FormikInput
              name="email"
              label="Email:"
              placeholder=""
              prefix={<Mail size={18} color="gray" />}
              className="field"
            />
            <FormikInput
              name="phone"
              label="Phone:"
              placeholder=""
              type="number"
              prefix={<Phone size={18} color="gray" />}
              className="field"
            />
            <FormikInput
              name="tax_number"
              label="Tax number:"
              placeholder=""
              type="number"
              prefix={<Code size={18} color="gray" />}
              className="field"
            />
            <FormikInput
              name="country"
              label="Country:"
              placeholder=""
              prefix={<Home size={18} color="gray" />}
              className="field"
            />

            <FormikInput
              name="city"
              label="city:"
              placeholder=""
              prefix={<Home size={18} color="gray" />}
              className="field"
            />
            <FormikInput
              name="contact_person"
              label="contact person:"
              placeholder=""
              prefix={<PersonStanding size={18} color="gray" />}
              className="field"
            />
            <FormikInput
              name="notes"
              label="notes :"
              placeholder=""
              required={false}
              prefix={<Notebook size={18} color="gray" />}
              className="field"
            />
            <FormikToggle
              name="is_active"
              label="Active"
              onLabel="Active"
              offLabel="Inactive"
            />
          </Form>
        </Modal>
      )}
    </Formik>
  );
}
