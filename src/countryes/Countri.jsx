import { useState } from "react";

const Countri = ({ countrye, visitedCountries }) => {

    const [style, setStyle] = useState(false)

    const visitedStyles = () => {

        // basic
        // if (style) {
        //     setStyle(false)
        // }else {
        //     setStyle(true)
        // }

        // ternari operator
        // style ? setStyle(false) : setStyle(true)

        setStyle(!style)
        visitedCountries(countrye)
    }
    
    return (
       <>
        <div className={`border-2 border-amber-200 rounded-xl m-3.5 p-3 ${style && 'bg-amber-200'}`}>
            <img src={countrye.flags.flags.png} alt={countrye.flags.flags.alt} />
            <h2>Name: {countrye.name.common}</h2>
            <p>Region: {countrye.region.region}</p>
            <p>Population: {countrye.population.population}</p>
            <button onClick={visitedStyles} className="bg-amber-200 rounded-xl p-2">{style ? 'Visited':'Not Visited'}</button>
        </div>
       </>
    );
};

export default Countri;