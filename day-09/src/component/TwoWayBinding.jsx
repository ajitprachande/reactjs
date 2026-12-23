import React, { useState } from 'react'
import './TwoWayBinding.css'
function TwoWayBinding() {
    const [product, setProduct] = useState({ Name: '', Price: 0, City: '', Stock: false });
    const [newProduct, setNewProduct] = useState({ Name: '', Price: 0, City: '', Stock: false });

    function HandleName(e) {
        setProduct({
            Name: e.target.value,
            Price: product.Price,
            City: product.City,
            Stock: product.Stock
        });
    }
    function HandlePrice(e) {
        setProduct({
            Name: product.Name,
            Price: Number(e.target.value),
            City: product.City,
            Stock: product.Stock
        });

    }
    function HandleCity(e) {
        setProduct({
            Name: product.Name,
            Price: product.Price,
            City: e.target.value,
            Stock: product.Stock
        });
    }
    function HandleStock(e) {
        setProduct({
            Name: product.Name,
            Price: product.Price,
            City: product.City,
            Stock: e.target.checked
        });
    }

    function ProductRegister(e) {
        e.preventDefault();
        setNewProduct(product)
    }

    return (
        <div>
            <div className="min-h-screen bg-gray-100 flex items-start gap-8 p-6">
                <div className="w-full md:w-[35%] bg-white rounded-xl shadow-xl p-8">
                    <h1>
                        Register Product
                    </h1>
                    <p className='py-3 font-bold text-2xl'>
                        Enter Product Details
                    </p>
                    <form className="space-y-5">
                        <div>
                            <label htmlFor="" className='block text-md text-grey-700'>Product Name</label>
                            <input type="text" onChange={HandleName} className='w-full border border-grey-300 rounded-lg px-2 py-2 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ' />
                        </div>
                        <div>
                            <label htmlFor="" className='block text-md text-grey-700 '>Product Price</label>
                            <input type="number" onChange={HandlePrice} className='w-full border border-grey-300 rounded-lg px-2 py-2 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ' />
                        </div>
                        <div>
                            <label htmlFor="" className='block text-md text-grey-700 '>City</label>
                            <select onChange={HandleCity} className='w-[50%] border border-gray-300 rounded-lg px-3 py-3 bg-white outline-none focus:ring-2 focus:ring-blue-500'>
                                <option value="">Select City</option>
                                <option value="solapur">Solapur</option>
                                <option value="mumbai">Mumbai</option>
                                <option value="pune">Pune</option>
                            </select>
                        </div>
                        <div className='flex items-center gap-3'    >

                            <input onChange={HandleStock} type="checkbox" id="stock" className='w-5 h-5 cursor-pointer accent-blue-600' />
                            <label className="font-medium text-md">Available in Stock</label>
                        </div>
                        <button
                            type='button'
                            onClick={ProductRegister}
                            className='w-full text-center text-white py-3 bg-blue-600 hover:bg-blue-700  rounded-lg shadow-xl  transition duration-200'>
                            Register product
                        </button>
                    </form>
                </div>
                <div className="w-[65%] bg-white shadow-xl rounded-xl p-8">
                    <h1>Product Details</h1>
                    <div className='w-[45%]'>
                        <div>
                            <label htmlFor="" className='block text-md text-grey-700'>Product Name is:</label>
                            <p className='w-full border border-grey-300 rounded-sm h-10'>
                                {newProduct.Name}
                            </p>
                        </div>
                        <div>
                            <label htmlFor="" className='block text-md text-grey-700 '>Product Price is:</label>
                            <p className='w-full border border-grey-300 rounded-sm  h-10 '>
                                {newProduct.Price}
                            </p>
                        </div>
                        <div>
                            <label htmlFor="" className='block text-md text-grey-700'>City</label>
                            <p className='w-full border border-grey-300 rounded-sm  h-10 '>
                                {newProduct.City}
                            </p>
                        </div>
                        <div>
                            <label htmlFor="" className='block text-md text-grey-700 '>Stock</label>
                            <p className='w-full border border-grey-300 rounded-sm  h-10 '>
                                {(newProduct.Stock) ? "Available" : "Out of Stock"}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default TwoWayBinding