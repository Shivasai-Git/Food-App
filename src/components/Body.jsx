import { useState , useEffect} from "react";
import RestroCard from "./RestarurantCard";
import Simmer from "./shimmer";

function Body() {
    const [Listsofrestaurants , setList] = useState([]);

    const [searchText , setText] = useState("");

    useEffect (() => {
        fetchData();
    },[]);

    const fetchData = async () =>{
        const data = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=17.9732255&lng=79.6057419&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING");
        const json = await data.json();
        setList(json.data.cards[4].card.card.gridElements.infoWithStyle.restaurants);
    }



    return (Listsofrestaurants.length === 0) ? <Simmer/> : (
        <div className='body'>
            <div className='filter'>
                <div className="filter-input">
                    <input type="search" value={searchText} onChange={(event) =>{
                        setText(event.target.value);
                    }} />
                </div>
                <button onClick={ () =>
                    const filterResturnat = Listsofrestaurants.filter((res) =>
                        res.info.name.toLowerCase().includes()
                    )
                }>Search</button>
                <button className="filter-btn" onClick={() => {
                    const filterdList = Listsofrestaurants.filter((res) => parseFloat(res.info.avgRating) >= 4.3); 
                    setList(filterdList);
                } }>Top Rated Restaurants
                </button>
            </div>
            <div className='card-container'>
                {Listsofrestaurants.map((restaurant) => (
                    <RestroCard key = {restaurant.info.id} resData={restaurant} />
                ))}
            </div>
        </div>
    );
}

export default Body;