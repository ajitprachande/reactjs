import React from 'react'
import { useFormik } from 'formik'

function FormikDemo() {
    function VerifyUserDetails(userDetails) {
        const errors = {};

        if (userDetails.UserName == '') {
            errors.UserName = "UserName is required.";
        } else if (userDetails.UserName <= 4) {
            errors.UserName = "UserName is too short";
        } else if (userDetails.UserName >= 10) {
            errors.UserName = "UserName is too long";
        }



        if (userDetails.Email == '') {
            errors.Email = "Email is required.";
        } else if (userDetails.Email.indexOf('@') <= 3) {
            errors.Email = "Email is Invalid"
        }

        if (userDetails.Password == '') {
            errors.Password = "Password is required."
        }

        if (userDetails.City === '') {
            errors.City = "City is required."
        }

        if (userDetails.Mobile === '') {
            errors.Mobile = "Mobile number is required.";
        }
        else if (!/^\+91\d{10}$/.test(userDetails.Mobile)) {
            errors.Mobile = "Enter +91 followed by 10 digits."
        }

        return errors;
    }
    const formik = useFormik({
        initialValues: {
            UserName: '',
            Email: '',
            Password: '',
            City: '',
            Mobile: '',
            Subscribe: true
        },
        validate: VerifyUserDetails,
        onSubmit: values => {
            alert(`UserName: ${values.UserName} \nSubscription: ${(values.Subscribe == true) ? "Subscribed" : "Not yet"} \nMobile Number: ${values.Mobile}
            `)
        }
    })
    return (
        <div className='container-fluid' style={{}}>
            <div className='mt-2 p-2 w-50 text-white ' style={{ backgroundColor: "RGB(60,176,241)" }}>
                <form onSubmit={formik.handleSubmit}>
                    <h2 className='text-center fw-bolder text-dark'>Login</h2>
                    <div className='w-50'>
                        <label htmlFor="UserName" className='form-label'>UserName</label>
                        <input type="text" name="UserName" className="form-control"
                            onChange={formik.handleChange} value={formik.values.UserName} />
                        <span className='text-danger p-1'>{formik.errors.UserName}</span>
                    </div>
                    <div className='w-50'>
                        <label htmlFor="Email" className='form-label'>Email</label>
                        <input type="email" name="Email" className="form-control"
                            onChange={formik.handleChange} value={formik.values.Email} />
                        <span className='text-danger p-1'>{formik.errors.Email}</span>
                    </div>
                    <div className='w-50'>
                        <label htmlFor="Password" className='form-label'>Password</label>
                        <input type="password" name="Password" className="form-control"
                            onChange={formik.handleChange} value={formik.values.Password} />
                        <span className='text-danger p-1'>{formik.errors.Password}</span>
                    </div>
                    <div className='w-50'>
                        <label htmlFor="City" className='form-label'>Select your City</label>
                        <select name="City" className="form-select"
                            onChange={formik.handleChange} value={formik.values.City}>
                            <option value="">Choose below city</option>
                            <option value="Solapur">Solapur</option>
                            <option value="Pune">Pune</option>
                            <option value="Mumbai">Mumbai</option>
                        </select>
                        <span className='text-danger p-1'>{formik.errors.City}</span>
                    </div>
                    <div className='w-50'>
                        <label htmlFor="Mobile" className='form-label'>Mobile No.</label>
                        <input type="text" name="Mobile" className="form-control"
                            onChange={formik.handleChange} value={formik.values.Mobile} />
                        <span className='text-danger p-1'>{formik.errors.Mobile}</span>
                    </div>
                    <div className='form-switch mt-3'>
                        <label className='form-label' htmlFor="Subscribe">Subscribe ?</label>
                        <input type="checkbox" name='Subscribe' className='form-check-input mx-3'
                            checked={formik.values.Subscribe} onChange={formik.handleChange} />
                    </div>
                    <div className='mt-3'>
                        <button type='submit' className='fw-bold btn btn-danger w-100'>Submit</button>
                    </div>
                </form>

            </div>
        </div>
    )
}

export default FormikDemo
