import React from 'react'
import { Formik, Field, Form, ErrorMessage, useFormik } from 'formik';
import * as yup from 'yup';

function FormComponent() {

    return (
        <div className='container-fluid shadow-sm d-flex  justify-content-center'>

            <Formik initialValues={{
                Username: '',
                Email: '',
                Password: '',
                City: ''
            }}
                validationSchema={
                    yup.object({
                        UserName: yup.string().min(4).max(10).required(),
                        Email: yup.string().email().required(),
                        Password: yup.string().required().min(6).max(15),
                        City: yup.string()
                    })
                }
                onSubmit={
                    values => {
                        // alert(`Account has been created.\nWelcome ${values.UserName}`)
                        alert(JSON.stringify(values))
                    }
                }
            >
                {
                    props =>
                        <Form className='w-50 border border-2 p-2'>
                            <h2 className='text-center'>Register</h2>
                            <div className='mt-2 fw-bold'>
                                <label htmlFor="UserName" className='form-label'>UserName</label>
                                <Field name="UserName" type="text" className='form-control'></Field>
                                <span className='text-danger' >
                                    <ErrorMessage name="UserName"></ErrorMessage>
                                </span>
                            </div>
                            <div className='mt-2 fw-bold'>
                                <label htmlFor="Email" className='form-label'>Email</label>
                                <Field name="Email" type="email" className='form-control'></Field>
                                <span className='text-danger' >
                                    <ErrorMessage name="Email"></ErrorMessage>
                                </span>
                            </div>
                            <div className='mt-2 fw-bold'>
                                <label htmlFor="Password" className='form-label'>Password</label>
                                <Field name="Password" type="password" className='form-control'></Field>
                                <span className='text-danger' >
                                    <ErrorMessage name="Password"></ErrorMessage>
                                </span>
                            </div>
                            <div className='mt-2 fw-bold' >
                                <label htmlFor="UserN ame" className='form-label'>Select Your City</label>
                                <Field name="City" as="select" className='form-select'>
                                    <option value="">Select city</option>
                                    <option value="Pune">Pune</option>
                                    <option value="Mumbai">Mumbai</option>
                                    <option value="Solapur">Solapur</option>
                                </Field>
                                <span className='text-danger' >
                                    <ErrorMessage name="City"></ErrorMessage>
                                </span>
                            </div>
                            <div className='mt-3'>
                                <button disabled={(props.isValid) ? false : true} className='w-100 btn btn-primary'>Register</button>
                            </div>

                        </Form>
                }
            </Formik>
        </div >
    )
}

export default FormComponent
