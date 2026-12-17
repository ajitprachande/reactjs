import React, { useEffect, useState } from 'react'


function WeatherApi() {
    const [weather, setWeather] = useState(null);

    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch("https://api.open-meteo.com/v1/forecast?latitude=17.6599&longitude=75.9064&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,wind_speed_10m&timezone=auto")
            .then(response => {
                if (!response.ok) {
                    throw new Error("Weather data not found.")
                }
                return response.json()
            })
            .then(data => {
                // console.log(data);                
                setWeather(data.current)
                setLoading(false)
            })
            .catch(error => {
                setError(error.message);
                setLoading(false)
            })
    }, [])

    return (
        <div>
            <div className='container-fluid bg-light py-5'>
                <div className="row justify-content-center">
                    <div className="col-md-7">
                        <h2 className='text-center mb-2'>
                            Solapur Weather
                        </h2>
                        <div className="card shadow-lg border-0 p-4" >
                            {loading && <p>Loading weather...</p>}
                            {error && <p className="text-danger">{error}</p>}
                            {
                                weather && (
                                    <>
                                        <p className='text-center mb-3'>

                                            {new Date(weather.time).toLocaleString("en-In", {
                                                weekday: "long",
                                                day: "numeric",
                                                month: "long",
                                                year: "numeric",
                                                hour: "2-digit",
                                                minute: "2-digit",
                                                hour12: true
                                            })}
                                        </p>
                                        <h1 className='text-center'>
                                            {weather.temperature_2m}°C
                                        </h1>
                                        <p className="text-center text-muted">
                                            Feels like {weather.apparent_temperature}°C
                                        </p>
                                        <p className="text-center fs-5">
                                            {weather.is_day ? (
                                                <>
                                                    <i className="bi bi-sun-fill text-warning me-2"></i>
                                                    Sunny / Daytime
                                                </>
                                            ) : (
                                                <>
                                                    <i className="bi bi-moon-stars-fill text-primary me-2"></i>
                                                    Nighttime
                                                </>
                                            )}
                                        </p>

                                        <div className='row mt-1 g-5'>
                                            <div className="col-md-4">
                                                <div className="card text-center p-3 h-100">
                                                    <i className="bi bi-wind text-primary fs-3"></i>
                                                    <h6 className='text-muted'>Wind Speed</h6>
                                                    <h3>{weather.wind_speed_10m} Km/h</h3>
                                                </div>
                                            </div>
                                            <div className="col-md-4">
                                                <div className="card text-center p-3 h-100">
                                                    <i className="bi bi-droplet-half text-primary fs-3"></i>
                                                    <h6 className='text-muted'>Humidity</h6>
                                                    <h3>{weather.relative_humidity_2m}%</h3>
                                                </div>
                                            </div>
                                            <div className="col-md-4">
                                                <div className="card text-center p-3 h-100">
                                                    <i className="bi bi-cloud-rain-fill text-primary fs-3"></i>
                                                    <h6 className='text-muted'>Rainfall</h6>
                                                    <h3>{weather.precipitation} mm</h3>
                                                </div>
                                            </div>
                                        </div>
                                    </>
                                )
                            }
                        </div>
                    </div>
                </div>
            </div>
        </div >
    )
}
export default WeatherApi
