import React from 'react'

const Productcards = ({ products , del}) => {
  del()

  return (
    <div className='p-2 border-2 rounded bg-gray-300 flex flex-col gap-4'>
        <div className="w-45">      
           <img src={products.image} alt="" />

        </div>
        <div>
            <h2 className='font-semibold'>{products.title.substring(0,20)}</h2>
            <p className='text-xs'>{products.category}</p>
            <p className='text-green-600'>${products.price.toFixed(2)}</p>
        </div>
        <button onClick={() => del(products.id)} className='p-2 bg-red-700 rounded-xl'>Delete</button>
    </div>
  )
}

export default Productcards