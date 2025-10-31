import { useState } from "react";
import ComiunityCards from "./ComiunityCards";

const Comiunity = ({ comiunities }) => {

    const [visitedCounts, setVisitedCounts] = useState([])
    

    const visitedCountryCount = (name) => {
        const newVisited = [...visitedCounts, name]
        setVisitedCounts(newVisited)
    }

    return (
        <>
            <h2 className="text-xl">Visited Countries: {visitedCounts.length}</h2>
            <h2 className="text-xl">Visited Countries Name!</h2>
            <ol>
                {
                    visitedCounts.map(country  => <li key={country.ccn3.ccn3}>{country.name.common}</li>)
                }
            </ol>
            <div className="grid grid-cols-12 gap-3">
                {
                    visitedCounts.map(country  => <img key={country.ccn3.ccn3} src={country.flags.flags.png} className="w-[150px]"></img>)
                }
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-1.5">
                {
                    comiunities?.map(comiunity => <ComiunityCards
                        key={comiunity.ccn3.ccn3}
                        comiunity={comiunity}
                        visitedCountryCount={visitedCountryCount}>
                    </ComiunityCards>)
                }
            </div>
        </>
    );
};

export default Comiunity;