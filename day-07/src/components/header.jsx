import React from 'react'

function Header() {
  return (
    <>
      <div className='flex justify-between mr-50 ml-50'>
        <div>
          <img src="netflixLogo.svg" alt="LOGO" className='w-40 mt-5' />
        </div>
        <div className='p-5'>
          <select name="language" id="language" className='mr-2 bg-transparent border-gray-200 text-white border py-0.5 px-4 rounded-md '>
            <option value="english" className='text-black'>English</option>
            <option value="hindi" className='text-black'>Hindi</option>
          </select>
          <button className='bg-red-600 py-1 rounded text-white px-3 hover:bg-red-700 font-semibold cursor-pointer' >Sign In</button>
        </div>

      </div>
    </>
  )
}

export default Header
