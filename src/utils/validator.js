import * as yup from "yup";

export const loginSchema = yup.object({
  email: yup.string().email().required(),
  password: yup.string().required().min(8),
});


export const changePasswordSchema = yup.object({
  current_password: yup.string()
    .required("Current password is required"),

  new_password: yup.string()
    .required("New password is required")
    .min(8, "New password must be at least 8 characters"),

  new_password_confirmation: yup.string()
    .required("Please confirm your new password")
    .oneOf(
      [yup.ref("new_password")],
      "Password confirmation does not match"
    ),
});


export const careerSchema = yup.object({
  title: yup
        .string()
        .required("English title is required")
        .max(255, "Max 255 characters"),

  description: yup.string().nullable(),

  min_salary: yup
    .number()
    .typeError("Min salary must be a number")
    .min(0, "Min salary must be >= 0")
    .nullable()
    .notRequired(),

  max_salary: yup
    .number()
    .typeError("Max salary must be a number")
    .min(0, "Max salary must be >= 0")
    .nullable()
    .notRequired(),

  is_active: yup.boolean().nullable().notRequired(),
});

export const employeeSchema = yup.object({

  name: yup.string().max(255, "Name must be at most 255 characters").required(),

  email: yup.string().email("Invalid email format").required(),

  password: yup
    .string()
    .nullable()
    .min(8, "Password must be at least 6 characters")
    .test("password-confirmed", "Passwords must match", function (value) {
      if (!value) return true;
      return value === this.parent.password_confirmation;
    }),

  password_confirmation: yup
    .string()
    .nullable()
    .oneOf([yup.ref("password"), null], "Passwords must match"),

  department_id: yup
    .number()
    .typeError("Department is required")
    .required("Department is required"),

  career_id: yup
    .number()
    .typeError("Career is required")
    .required("Career is required"),

  code: yup.string().nullable(),

  status: yup
    .string()
    .required("Status is required")
    .oneOf(["active", "inactive"]),

  hire_date: yup
    .date()
    .required("Hire date is required")
    .typeError("Invalid date"),

  salary: yup
    .number()
    .typeError("Salary must be a number")
    .required("Salary is required")
    .min(0, "Salary must be at least 0"),
});


export const departmentSchema = yup.object({
  name: yup.string().required("name is required").max(255),

  description: yup.string().nullable(),

  is_active: yup.boolean().required(),
});



 
export const productsSchema = yup.object({
  category_id: yup
    .number()
    .required("Category is required")
    .typeError("Category is required"),

  name: yup
    .string()
    .required("Name is required")
    .max(255, "Name must not exceed 255 characters"),

  description: yup
    .string()
    .nullable(),

  status: yup
    .string()
    .required("Status is required")
    .oneOf(
      ["draft", "published", "archived"],
      "Invalid status"
    ),

  is_active: yup
    .boolean(),

  is_featured: yup
    .boolean(),
});
 
 
export const supplierSchema = yup.object({
  name: yup.string()
    .required("Name is required")
    .max(255, "Name must not exceed 255 characters"),

  email: yup.string()
    .email("Invalid email address")
    .required("Email is required")
    .max(255, "Email must not exceed 255 characters"),

  phone: yup.string()
    .required("Phone is required")
    .max(30, "Phone must not exceed 30 characters"),

  address: yup.string()
    .required("Address is required"),

  city: yup.string()
    .required("City is required")
    .max(255, "City must not exceed 255 characters"),

  country: yup.string()
    .required("Country is required")
    .max(255, "Country must not exceed 255 characters"),

  tax_number: yup.string()
    .required("Tax number is required")
    .max(255, "Tax number must not exceed 255 characters"),

  contact_person: yup.string()
    .required("Contact person is required"),

  notes: yup.string()
    .nullable(),

  is_active: yup.boolean()
    .required("Status is required")
    .default(true),
}); 