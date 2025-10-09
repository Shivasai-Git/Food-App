import RestroCard from "./RestarurantCard";
import resList from "../utils/mockdata";

const Body = () => {
    return(
        <div className='body'>
            <div className='search'>
                <input type='search' className="" />
            </div>
            <div className='card-container'>
                {resList.map((restaurant) => (
                <RestroCard key={restaurant.info.resId} resData={restaurant} />
                ))}
            </div>
        </div>
    )
}

export default Body;