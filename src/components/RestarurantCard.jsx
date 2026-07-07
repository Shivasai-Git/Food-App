const RestroCard = (props) => {
  const { resData } = props;

  const {
    image,
    name,
    description,
    rating,
    reviewCount,
    ingredients
  } = resData;

  return (
    <div
      className="restro-card"
      style={{
        backgroundColor: '#f0f0f0',
      }}
    >
      <img
        className="restrologo"
        src={
          image || "https://www.themealdb.com/images/media/meals/ustsqw1468250014.jpg"
        }
        alt="Biryani"
      />
      <h3>{name}</h3>
      <p>{description}</p>
      <p>Rating: {rating}</p>
      <p>Reviews: {reviewCount}</p>
      <p>Ingredients: {ingredients.join(", ")}</p>
    </div>
  );
};

export default RestroCard;