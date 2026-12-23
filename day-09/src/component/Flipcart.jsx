import React, { useEffect, useState } from 'react'

function Flipcart() {
    const [category, setCategory] = useState([]);
    const [product, setProduct] = useState([]);

    function LoadCategory() {
        fetch('https://fakestoreapi.com/products/categories')
            .then(response => response.json())
            .then(data => {
                data.unshift("all")
                setCategory(data)
            })
    }
    function LoadProducts(url) {
        fetch(url)
            .then(response => response.json())
            .then(data => {
                setProduct(data)
            })
    }

    useEffect(() => {
        LoadCategory()
        LoadProducts('https://fakestoreapi.com/products/')
    }, [])

    function HandleCategoryChange(e) {
        if (e.target.value == 'all') {
            LoadProducts('https://fakestoreapi.com/products/')
        }
        LoadProducts(`https://fakestoreapi.com/products/category/${e.target.value}`)


    }

    return (
        <div>
            <div className='flex mt-5'>
                <div className='bg-amber-300 h-fit border-0 rounded-lg'>
                    <select className='p-2 border rounded-lg text-md' onChange={HandleCategoryChange}>
                        {
                            category.map(cat =>
                                < option  className='bg-amber-300 border-2 rounded-lg text-black' value={cat} key={cat} > {cat}</option>
                            )
                        }
                    </select>
                </div>
                <div>
                    <div className='flex flex-wrap justify-center w-[70%]'>
                        {
                            product.map(prod => (
                                <div key={prod} className='w-[30%] border-2 rounded-lg m-2'>
                                    <div>
                                        <img src={prod.image} className='w-full object-contain' style={{ height: "180px", width: "220px" }} />
                                    </div>
                                    <div className=''>
                                        {prod.title}
                                        <dl>
                                            <dt>Price</dt>
                                            <dd>{prod.price}</dd>
                                            <dt>Ratings</dt>
                                            <dd>{prod.rating.rate} [{prod.rating.count}]</dd>
                                        </dl>
                                    </div>
                                </div>
                            ))
                        }
                    </div>



                </div>
                <div></div>
            </div>

        </div >
    )
}

export default Flipcart
