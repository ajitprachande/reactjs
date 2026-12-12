import React, { useState } from 'react'
import { useForm } from "react-hook-form"

import './App.css';

const ROLES = ["Frontend", "Backend", "Web developer", "Python dev", "AI Engineer"];

function HookForm() {

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful, isSubmitting },
    getValues
  } = useForm({ defaultValues: { name: "ajit" }, mode: "onTouched" })

  if (isSubmitSuccessful) {
    return (
      <div>
        <h2>Form submits successfully</h2>
      </div>
    )
  }

  function submit(data) {
    return new Promise((res) => console.log("Submitted", data))
  }



  return (
    <div>
      <h2>HookForm</h2>
      <form className='form' onSubmit={handleSubmit(submit)}>
        <label htmlFor="">Full Name
          <input {...register('name', { required: 'name is req*' })} />
          {errors.name && <span> {errors.name.message}</span>}
        </label>
        <label htmlFor="">Email
          <input type='email' {...register('email', { required: 'email is req*' })} />
          {errors.email && <span>{errors.email.message}</span>}
        </label>
        <button type='submit'>Submit</button>
      </form>



    </div>
  )
}

export default HookForm
