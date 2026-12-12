import './App.css'


import React, { useState } from 'react'

const ROLES = ["Frontend", "Backend", "Web developer", "Python dev", "AI Engineer"];

function ManualForm() {

  //1.   To handle states of form (fields) //we can also make different different states for each-one OR to control all in one state you can just like below
  const [values, setValues] = useState({
    name: "",
    email: "",
    role: "Frontend",
    experience: "",
    cover: ""
  });

  //2. to handle forms error   
  const [errors, setErrors] = useState({})

  //3. to handle form "submit" state 
  const [submitted, setsubmitted] = useState(false);

  //4. 
  function set(field) {
    return (e) => setValues((v) => ({
      ...v,
      [field]: e.target.value
    }));
  }

  //validation fields manual way: [later you can use zod or any other library/tool]

  function validation(v) {
    const error = {}
    if (!v.name.trim()) error.name = "Name is required"
    if (!v.email.trim()) error.email = "email is required"
    if (!v.role) error.role = "role is required"
    if (!v.experience.trim()) error.experience = "Experience is required."

    return error;
  }

  function handleSubmit(event) {
    event.preventDefault();

    const e = validation(values);

    setErrors(e);

    if (Object.keys(e).length === 0) setsubmitted(true);
  }
  if (submitted) {
    return (
      <div>
        <h2>Form Submitted successfully {values.name} </h2>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate  className='form'>

      <div className=''>
        <label htmlFor="">Full Name
          <input type="text" value={values.name} onChange={set('name')} />
          {errors.name && <span style={{ color: "red" }}> {errors.name}</span>}
        </label>

        <label htmlFor="">Email
          <input type="email" value={values.email} onChange={set('email')} />
          {errors.email && <span style={{ color: "red" }}> {errors.email}</span>}
        </label>

        <label>
          Role
          <select value={values.role} onChange={set("role")}>
            {ROLES.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
          {errors.role && <span style={{ color: "red" }}>{errors.role}</span>}
        </label>

        <label htmlFor="">Experience
          <input type="text" value={values.experience} onChange={set('experience')} />
          {errors.experience && <span style={{ color: "red" }}> {errors.experience}</span>}
        </label>
        <button type='submit'>Submit</button>
      </div>
    </form>
  )
}

export default ManualForm
