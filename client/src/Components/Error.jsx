import React from 'react'

function Error() {
  return (
    <div className='flex justify-center items-center flex-col gap-2 text-red-500 font-bold min-h-screen'>
        <h1 className='text-3xl '>Error 404</h1>
        <p>Page not found</p>
        <button className='border border-red-500 text-red-500 my-2 cursor-pointer hover:scale-95 transition-all ease-in-out duration-200 px-4 py-2 rounded-md' onClick={() => history.back()}>Go Back</button>
    </div>
  )
}
export default Error
