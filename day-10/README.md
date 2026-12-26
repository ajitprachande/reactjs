# Day 10: Formik & Yup Form Validation in React

## What I Learned Today is

I learned how to handle forms and implement form validation in React using **Formik** and **Yup** libraries.

I explored two different approaches to form validation:

1. Custom Form Validation using Formik.
2. Schema-based Form Validation using Formik and Yup.

---

## 1. Formik in React

Formik is a popular React library used to manage form handling.

It helps us manage:
- Form input values.
- Form submission.
- Form validation.
- Error messages.
- Input change and blur events.

### Important Formik Properties and Methods

| Property / Method | Description |
|---|---|
| `useFormik()` | Creates and manages form state. |
| `initialValues` | Defines initial values of form fields. |
| `handleSubmit` | Handles form submission. |
| `handleChange` | Updates input values when they change. |
| `values` | Stores current form values. |
| `errors` | Stores validation error messages. |
| `getFieldProps()` | Provides input properties such as name, value, onChange and onBlur. |

---

## 2. Custom Form Validation using Formik

In this approach, I created my own validation function using JavaScript conditions.

I used the `validate` property inside `useFormik()` to connect my custom validation function.

### What I Practised

- Created a custom validation function.
- Validated username and email.
- Checked password and required fields.
- Displayed validation errors using `formik.errors`.
- Used `handleChange` and `values` to manage inputs.
- Implemented dropdowns and checkbox fields.

---

## 3. Yup Validation with Formik

Yup is a JavaScript schema validation library.

Instead of writing multiple `if-else` conditions, we can define validation rules using Yup's built-in methods.

Formik supports Yup through its `validationSchema` property.

### Installation

```bash
npm install formik yup
```

### Important Yup Methods

| Method | Description |
|---|---|
| `yup.object()` | Creates an object validation schema. |
| `yup.string()` | Validates string values. |
| `yup.number()` | Validates numeric values. |
| `required()` | Makes a field mandatory. |
| `min()` | Defines the minimum value or length. |
| `max()` | Defines the maximum value or length. |
| `email()` | Validates email format. |
| `typeError()` | Displays an error when the value has an incorrect type. |

---

## 4. Custom Validation vs Yup Validation

| Custom Validation | Yup Validation |
|---|---|
| Written using JavaScript conditions. | Written using validation schemas. |
| Uses `validate`. | Uses `validationSchema`. |
| More manual coding. | Less repetitive validation code. |
| Complete control over custom logic. | Provides built-in validation methods. |

---

## 5. Key Takeaways

- Learned how to manage forms using Formik.
- Understood how `useFormik()` works.
- Practised custom form validation using JavaScript.
- Learned schema-based validation using Yup.
- Understood the difference between `validate` and `validationSchema`.
- Implemented text inputs, dropdowns, checkboxes and form submission.
- Displayed validation error messages dynamically.

**Next Goal:** In next, we will Explore advanced form validation, reusable form components and conditional validation in React.