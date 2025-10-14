const RestroCard = (props) => {
  const { resData } = props;

  const {
    cloudinaryImageId,
    name,
    cuisines,
    avgRating,
  } = resData.info;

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
          'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/' +
          cloudinaryImageId
        }
        alt="Biryani"
      />
      <h3>{name}</h3>
      <h4>{cuisines.join(', ')}</h4>
      <h4>{avgRating} stars</h4>
    </div>
  );
};

export default RestroCard;