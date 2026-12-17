import React, { useState, useEffect } from 'react'
function NasaApi() {
    //apod = Astronomy Picture of the Day
    const [apod, setApod] = useState([]);

    useEffect(() => {
        fetch("https://science.nasa.gov/wp-json/wp/v2/apod-basic/?api_key=DEMO_KEY")
            .then(response => response.json())
            .then(data => {
                setApod(data)
            })
    }, [])
    return (
        <div>
            <h2 className="text-center mb-4 fw-bold">
                NASA Astronomy Explorer
            </h2>
            <div className='table-responsive shadow rounded'>

                <table className='table table-hover mb-0 align-middle'>
                    <thead className='table-dark'>
                        <tr>
                            <th>ID</th>
                            <th>Title</th>
                            <th>Description</th>
                            <th className='text-center'>Preview</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            apod.map(photo =>
                                <tr key={photo.post_id}>
                                    <td>{photo.post_id}</td>
                                    <td>{photo.title}  </td>
                                    <td style={{ minWidth: "200px", maxWidth: "300px" }} >{photo.alt}</td>
                                    <td>
                                        <img src={photo.hdurl} alt={photo.title} height={350} width={200} className='img-thumbnail shadow-sm' />
                                    </td>
                                </tr>
                            )
                        }
                    </tbody>
                </table>
            </div>

        </div>
    )
}

export default NasaApi;