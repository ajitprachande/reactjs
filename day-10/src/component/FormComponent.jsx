import React, { useState } from 'react'

function FormComponent() {

    const [users, setUsers] = useState([
        { 'userId': "ajit" },
        { 'userId': "ajit15" },
        { "userId": "ajstar", },
        { "userId": "amit", },
        { "userId": "omraj", }
    ])

    const [userMsg, setUserMsg] = useState('')
    const [HideMsg, setHideMsg] = useState('')
    const [cityMsg, setCityMsg] = useState('')
    const [flag, setFlag] = useState(false);

    function VerifyUserId(e) {
        for (var user of users) {
            if (user.userId == e.target.value) {
                setUserMsg("UserId taken - Try different")
                setFlag(false)
                break;
            }
            else {
                setUserMsg("UserId available.")
                setFlag(true)
            }
        }
    }

    function HideUserMsg(e) {
        if (e.target.value == '') {
            setUserMsg("UserId is required.")
        }
        else {
            setUserMsg('');
        }
    }
    function VerifyCity(e) {
        if (e.target.value == '') {
            setCityMsg("Select below mentioned your city")
        }
        else {
            setCityMsg('')
        }
    }
    return (
        <div className='container-fluid'>
            <h2>Register Form</h2>
            <dt className='w-25'>
                <dl>UserId</dl>
                <dd>
                    <input type="text" onBlur={HideUserMsg} onKeyUp={VerifyUserId} />
                </dd>
                <dd className={(flag==true) ? "text-success" : "text-danger"}>{userMsg}</dd>
                <dl>
                    Your City
                </dl>   
                <dd>
                    <select onChange={VerifyCity}>
                        <option value="">Select you city</option>
                        <option value="solapur">solapur</option>
                        <option value="mumbai">mumbai</option>
                        <option value="pune">pune</option>
                    </select>
                </dd>
                <dd className='text-danger'>{cityMsg}</dd>
            </dt>
        </div>
    )
}
export default FormComponent
