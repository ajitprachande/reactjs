import React, { useState, useEffect } from 'react';
import "@fortawesome/fontawesome-free/css/all.min.css";


function ShoppingComponent() {

    const [Category, setCategory] = useState([])
    const [Products, setProducts] = useState([])
    const [CartItems, SetCartItems] = useState([])
    const [ItemsCount, SetItemsCount] = useState(0)

    function GetCartItemsCount(cart) {
        SetItemsCount(cart.length);
    }

    function LoadCategory() {
        fetch("https://fakestoreapi.com/Products/Categories")
            .then(Response => Response.json())
            .then(data => {
                data.unshift("all")
                setCategory(data)
            })
    }

    function LoadProducts(url) {
        fetch(url)
            .then(Response => Response.json())
            .then(data => {
                setProducts(data)
            })
    }


    useEffect(() => {
        LoadCategory();
        LoadProducts('https://fakestoreapi.com/Products/');


    }, [CartItems.length])


    function HandleCategoryChange(e) {
        if (e.target.value == 'all') {
            LoadProducts('https://fakestoreapi.com/products')
        }
        LoadProducts(`https://fakestoreapi.com/products/category/${e.target.value}`)

    }

    function handleAddtoCart(e) {
        alert("Item added to cart.")

        fetch(`https://fakestoreapi.com/products/${e.currentTarget.id}`)
            .then(response => response.json())
            .then(data => {

                const newCartItem = {
                    ...data,
                    cartItemId: crypto.randomUUID()
                }
                const updatedCart = [...CartItems, newCartItem];
                SetCartItems(updatedCart)
                GetCartItemsCount(updatedCart);

            })
    }
    function removeCart(e) {

        const cartItemId = e.currentTarget.id

        const updatedCart = CartItems.filter(
            item => item.cartItemId !== cartItemId
        )
        SetCartItems(updatedCart)
        GetCartItemsCount(updatedCart);
    }

    return (
        <div className=''>
            <header className='bg-blue-600 py-5 text-white'>
                <h1 className='text-center'>Let's Shop today</h1>

            </header>
            <section className='flex items-start gap-2 p-2 '>

                <div className='w-[15%]'>
                    <label>Select a Category</label>
                    <select className='w-full bg-blue-300 rounded p-1' onChange={HandleCategoryChange}>
                        {
                            Category.map(cat =>
                                <option className='bg-white p-1' value={cat} key={cat}>{cat}</option>

                            )
                        }
                    </select>


                </div>
                <main className='w-[60%] flex flex-wrap justify-center'>
                    {
                        Products.map(prod => (
                            <div key={prod.id} className=" card p-1 m-1 w-[30%] rounded border-2 border-blue-500">
                                <img src={prod.image} className="object-contain w-full h-48 rounded-lg bg-blue-100 hover:bg-blue-300" />

                                <div className='text-x font-semi text-grey-800 h-25'>
                                    <p>{prod.title}</p>
                                </div>
                                <div>
                                    <dl >
                                        <dt className='text-x font-semibold'>
                                            Price
                                        </dt>
                                        <dd className='font-semibold rounded-lg  w-20 text-center bg-blue-100 hover:bg-blue-300'>
                                            {prod.price} ₹
                                        </dd>
                                        <dt className='text-x font-semibold mt-1'>Rating</dt>
                                        <dd className='font-semibold'>
                                            <span className="fa-solid fa-star text-yellow-500 text-sm"></span>
                                            {prod.rating.rate} <span>[{prod.rating.count}]</span>
                                        </dd>
                                    </dl>

                                </div>
                                <div>

                                    <button
                                        onClick={handleAddtoCart}
                                        id={prod.id}
                                        className='w-full bg-blue-500 rounded-lg shadow-xl text-white font-semibold py-1'>
                                        <i className="fa-solid fa-cart-shopping"></i> Add to Card
                                    </button>
                                </div>
                            </div>
                        ))
                    }

                </main>
                <aside className='w-[25%]'>
                    <button className='w-full bg-blue-600 p-2 text-white font-bold rounded-md' >
                        <i class="fa-solid fa-cart-shopping"></i>
                        [ {ItemsCount} ] Your cart Items
                    </button>
                    <div className=" mt-2 overflow-x-auto rounded-lg border border-gray-200">
                        <table className='w-full border-collapse text-center'>
                            <thead className='bg-gray-200 border-b-2'>
                                <tr>
                                    <th>Name</th>
                                    <th>Price</th>
                                    <th>image</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody className='divide-y divide-gray-500'>
                                {
                                    CartItems.map(item =>
                                        <tr className="hover:bg-gray-100" key={item.id}>
                                            <td>
                                                {item.title}
                                            </td>
                                            <td>
                                                {item.price}
                                            </td>
                                            <td>
                                                <img style={{ height: "100px", width: "100px" }} src={item.image} />
                                            </td>
                                            <dt className='text-center mt-5 p-2'>
                                                <button id={item.cartItemId} onClick={removeCart} className='bg-red-500 text-center text-white p-2 rounded-lg hover:bg-red-600 cursor-pointer' >
                                                    <i class="fa-regular fa-trash-can"></i>
                                                </button>
                                            </dt>
                                        </tr>
                                    )
                                }
                            </tbody>
                        </table>
                    </div>
                </aside>
            </section>
        </div>
    )
}

export default ShoppingComponent
