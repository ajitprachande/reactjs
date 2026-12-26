import React from 'react'
import { useFormik } from 'formik'
import * as yup from 'yup';


function YupValidation() {

    const formik = useFormik({
        initialValues: {
            UserName: '',
            Email: '',
            Password: '',
            Age: ''
        },
        validationSchema: yup.object({
            UserName: yup.string().required("name is required").min(4, "name too short").max(10, "name too long"),
            Email: yup.string().required("Email required.").email(),
            Password: yup.string().required().min(6).max(15),
            Age: yup.number().required().min(6).max(120)
        }),
        onSubmit: values => {
            alert(`Registered ${values.UserName}`);
        }

    })


    return (
        <div className='container-fluid border border-2 m-2 p-2 w-50 shadow shadow-lb'>
            <form onSubmit={formik.handleSubmit}>
                <h2 className='text-center'>Register</h2>
                <div>
                    <label className='form-label mt-2 ' htmlFor="UserName">UserName</label>
                    <input type="text" className='form-control' name="UserName"
                        {...formik.getFieldProps('UserName')}
                    />
                    <span className='text-danger'>{formik.errors.UserName}</span>
                </div>
                <div>
                    <label htmlFor="Email" className='form-label mt-2' >Email</label>
                    <input type="email" name="Email" className='form-control'
                        {...formik.getFieldProps('Email')} />
                    <span className='text-danger'>{formik.errors.Email}</span>
                </div>
                <div>
                    <label htmlFor="Password" className='form-label mt-2' >Password</label>
                    <input type="password" name="Password" className='form-control'
                        {...formik.getFieldProps('Password')} />
                    <span className='text-danger'>{formik.errors.Password}</span>
                </div>
                <div>
                    <label htmlFor="Age" className='form-label mt-2' >Age</label>
                    <input type="text" name="Age" className='form-control'
                        {...formik.getFieldProps('Age')} />
                    <span className='text-danger'>{formik.errors.Age}</span>
                </div>
                <div className='mt-2'>
                    <button className='btn btn-primary w-100'> Register</button>
                </div>
            </form>

        </div>
    )
}

export default YupValidation
