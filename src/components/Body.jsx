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
        const data = await fetch("https://dummyjson.com/recipes");
        const json = await data.json();
        setList(json.recipes);
    }

    const onCLickSearch = () => {
        const filterdList = Listsofrestaurants.filter((res) => res.info.name.toLowerCase().includes(searchText.toLowerCase()));
        setList(filterdList);
    }



    return (Listsofrestaurants.length === 0) ? <Simmer/> : (
        <div className='body'>
            <div className='filter'>
                <div className="filter-input">
                    <input type="search" value={searchText} onChange={(event) =>{
                        setText(event.target.value);
                    }} />
                </div>
                <button onClick={onCLickSearch}>Search</button>
                <button className="filter-btn" onClick={() => {
                    const filterdList = Listsofrestaurants.filter((res) => parseFloat(res.info.avgRating) >= 4.3); 
                    setList(filterdList);
                } }>Top Rated Restaurants
                </button>
            </div>
            <div className='card-container'>
                {Listsofrestaurants.map((restaurant) => (
                    <RestroCard key = {restaurant.id} resData={restaurant} />
                ))}
            </div>
        </div>
    );
}

export default Body;