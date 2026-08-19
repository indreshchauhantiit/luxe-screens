import { Link } from "react-router-dom";

function TheatreCard({ theatre }) {

  return (
    <div className="theatre-card">

      <img
        src={theatre.image}
        alt={theatre.name}
      />

      <div className="card-content">

        <h3>{theatre.name}</h3>

        <p>
          Capacity: {theatre.capacity}
        </p>

        <div className="features">

          {theatre.features.map((feature, index) => (
            <span key={index}>
              {feature}
            </span>
          ))}

        </div>

        <h2>
          ₹{theatre.price}
        </h2>

        <div className="card-buttons">

          <Link
            to={`/gallery/${theatre.id}`}
            className="btn-outline"
          >
            View
          </Link>

          <button className="btn-primary">
            Book Now
          </button>

        </div>

      </div>

    </div>
  );
}

export default TheatreCard;