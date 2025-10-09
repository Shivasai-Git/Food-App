const RestroCard = ({resData}) =>{
    const image = resData.info.image.url;
    const name = resData.info.name;  
    return(
        <div className='restro-card'>
            <img className='restrologo' alt='restro-logo' src=
            {
              image
            }/>
            <h3>{name}</h3>
            <h4></h4>
        </div>
    )
}

export default RestroCard;