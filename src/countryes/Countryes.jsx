import { Suspense, } from "react";
import Country from "./Country";
import Spinner from "../cards/Spinner";

const Countryes = () => {
    
    const datas = fetch("https://openapi.programming-hero.com/api/all")
            .then(res => res.json())

        // useEffect ((
        //     fetch("https://openapi.programming-hero.com/api/all")
        //         .then(res => res.json()).then(data => console.log(data))
        // ) => {}, [])
    
    return (
        <div className="border-2 border-amber-200 rounded-xl m-3.5 p-3">
            <h2 className="text-3xl font-medium text-amber-200 text-center">Countries!</h2>

         <Suspense fallback={<Spinner></Spinner>}>
   
                <Country countrye={datas}></Country>
    
        </Suspense>
            
        </div>
    );
};

export default Countryes;