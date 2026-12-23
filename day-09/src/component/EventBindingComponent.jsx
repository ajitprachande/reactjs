import React, { useState } from 'react'

function EventBindingComponent() {
    const [userName, setUsername] = useState("AJIT");

    function NameHandler(e) {
        // console.log(e.target.value);
        setUsername(e.target.value)
    }

    return (
        <div>
            <div className='mt-5'>
                <label htmlFor="">Enter your Name</label>
                <input type="text" value={userName} onChange={NameHandler} className='bg-gray-500 border text-white' />
            </div>
            <div className="mt-5">
                <h1>Hello {userName}</h1>
            </div>
        </div>
    )
}
export default EventBindingComponent