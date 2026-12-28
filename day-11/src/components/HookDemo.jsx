import React, { useEffect, useState } from 'react'

export default function HookDemo() {
    const [Msg, setMsg] = useState();

    function HandleSuccss() {
        setMsg(<SuccessComp></SuccessComp>)
    }
    function HandleError() {
        setMsg(<ErrorComp></ErrorComp>)
    }
    return (
        <div className='container-fluid'>
            <h1>React Hooks Examples</h1>
            <div >
                <button onClick={HandleSuccss} className='m-2 btn btn-success'>Success</button>
                <button onClick={HandleError} className='btn btn-danger'>Error</button>
            </div>
            <hr />
            <div>
                {Msg}
            </div>

        </div>
    )
}
function SuccessComp() {
    useEffect(() => {
        // Mounting
        alert('Succeess component will mount.');
        return (() => {
            // Unmounting
            alert('success component will unmount.');
        })
    }, [])
    return (
        <div>
            <h1>Login Success</h1>
        </div>
    )
}
function ErrorComp() {
    useEffect(() => {
        alert('Error component will mount.');
        return (() => {
            alert('Error component will unmount.');
        })
    }, [])
    return (
        <div>
            <h1>Invalid Credentials...</h1>
        </div>
    )
}