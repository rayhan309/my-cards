import { useState } from "react";

const ComiunityCards = ({ comiunity, visitedCountryCount }) => {


    const [styles, settStyles] = useState(false)

    const visitedStyles = () => {
        settStyles(!styles)
        visitedCountryCount(comiunity)
    }

    return (
        <>
            <div className={`border-2 border-cyan-200 p-2 rounded-xl text-center space-y-1.5 ${styles && 'bg-cyan-200'}`}>
                <img className="rounded-md md:h-[170px] w-full" src={comiunity.flags.flags.png} alt={comiunity.flags.flags.alt} />
                <p>{comiunity.name.common}</p>
                <button onClick={visitedStyles} className="p-2 rounded-lg bg-cyan-100 hover:bg-cyan-200 mx-auto">{styles ? 'Visited' : 'Not Visited'}</button>
            </div>
        </>
    );
};

export default ComiunityCards;