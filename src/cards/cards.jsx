import { use } from "react";
import Crad from "./Crad";

const Cards = ({photos}) => {

    const usePhotos = use(photos)
    
    return (
        <div className="grid grid-cols-3 gap-3.5">
            {
                usePhotos.map(users => <Crad key={users.id} users={users}></Crad>)
            }
        </div>
    );
};

export default Cards;