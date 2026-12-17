import React from 'react'

function NestedData() {
    const menu = [
        {
            category: "Electronics", products: ["mobile", "laptop", "TV"]
        },
        {
            category: "Fashion", products: ["sun-glasses", "shoes", "perfumes"]
        }
    ]

    return (
        <div>
            <div className='container-fluid'>
                <h1>Nested Iteration</h1>
                <ol >
                    {
                        menu.map((item) =>
                            <li>{item.category}
                                <ul>
                                    {
                                        item.products.map((product) =>
                                            <li>{product}</li>
                                        )
                                    }
                                </ul>
                            </li>
                        )
                    }
                </ol>
                <hr />
                <div>
                    <h1>Nested presentaion select box</h1>
                    <select>
                        {
                            menu.map((items) =>
                                <optgroup key={items.category} label={items.category}>
                                    {
                                        items.products.map((product) =>
                                            <option value={product} label={product}></option>
                                        )
                                    }
                                </optgroup>
                            )
                        }
                    </select>
                </div>
            </div>
        </div >
    )
}
export default NestedData
