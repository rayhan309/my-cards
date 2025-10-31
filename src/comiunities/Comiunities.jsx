import { useEffect, useState } from "react";
import Comiunity from "./Comiunity";

const Comiunities = () => {

    // const comiunities = fetch("https://openapi.programming-hero.com/api/all")
    //     .then(res => res.json())

    const [data, setData] = useState([])

    useEffect(() => {
        fetch("https://openapi.programming-hero.com/api/all")
            .then(res => res.json())
                .then(data => setData(data))
    }, [])

    const comiunities = data.countries;

    return (
        <>
            <div>
                <h2 className='text-2xl font-semibold text-gray-700 text-center my-4'>Heloo World!</h2>
                <Comiunity comiunities={comiunities}></Comiunity>
            </div>
        </>
    );
};

export default Comiunities;