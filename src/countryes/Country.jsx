import { use, useState } from "react";
import Countri from "./Countri";

const Country = ({ countrye }) => {

    const [visitedCountry, setVisitedCountry] = useState([])

    const visitedCountries = (coun) => {
        const newVisitedCountry = [...visitedCountry, coun];
        setVisitedCountry(newVisitedCountry)

    }

    const countrie = use(countrye)
    const countries = countrie.countries;

    return (
        <>
            <h2>Visited Counrties: {visitedCountry.length}</h2>
            <ol>
                {
                    visitedCountry.map(country => <li>{country.name.common}</li>)
                }
            </ol>
            <div className="grid grid-cols-3 gap-3">
                {
                    countries.map(countrye => <Countri
                        key={countrye.cca3.cca3}
                        countrye={countrye}
                        visitedCountries={visitedCountries}>
                    </Countri>)
                }
            </div>
        </>
    );
};

export default Country;