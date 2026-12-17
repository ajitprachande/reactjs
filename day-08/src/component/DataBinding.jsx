export default function DataBinding() {

    const Products = [];

    Products.push({
        name: "Redmi",
        price: 14999.80,
        stock: true
    });
    Products.push({
        name: "Iphone10",
        price: 25000.80,
        stock: false
    });
    Products.push({
        name: "Vivo",
        price: 15000.80,
        stock: true
    });
    Products.push({
        name: "Nokia",
        price: 1000,
        stock: false
    })


    var Mobiles = ["Redmi", "vivo", "Samsung", "oppo", "Google pixel"];

    return (
        <>
            <h1 className="text-center">Data Binding in react</h1>
            <h1>Product details</h1>
            <table border={3} cellpadding={4} cellSpacing={1} className="table table-borderd table-hover w-50" >
                <thead>
                    <th>Name</th>
                    <th>Price</th>
                    <th>Stock</th>
                </thead>
                <tbody>
                    {Products.map((product, index) => (
                        <tr key={index}>
                            <td>
                                {product.name}
                            </td>
                            <td>
                                ₹{product.price}
                            </td>
                            <td>
                                {(product.stock) == true ? <span className="badge bg-success">Available</span> : <span className="badge bg-danger">Out of Stock</span>}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <hr />

            <div className="m-2">
                <h1>Mobile Categories</h1>
                <select>
                    {Mobiles.map(mobile =>
                        <option value={mobile} key={mobile}>{mobile}</option>
                    )}
                </select>
            </div>


        </>
    )

}