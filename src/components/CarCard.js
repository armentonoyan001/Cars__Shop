import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { FavoritesContext } from '../context/FavoritesContext';
import './CarCard.css';

const CarCard = ({ car }) => {
  const { toggleFavorite, isFavorite } = useContext(FavoritesContext);

  return (
    <div className="car-card">
      <div className="car-image">
        <img src={car.main_image} alt={`${car.brand} ${car.model}`} />
        <button 
          className={`favorite-btn ${isFavorite(car.id) ? 'active' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            toggleFavorite(car.id);
          }}
        >
          {isFavorite(car.id) ? '❤️' : '🤍'}
        </button>
        <div className="car-condition">{car.condition === 'New' ? 'Նոր' : 'Օգտագործված'}</div>
      </div>
      <div className="car-info">
        <div className="car-header">
          <h3>{car.brand} {car.model}</h3>
          <span className="car-year">{car.year}</span>
        </div>
        <div className="car-details">
          <span>⛽ {car.fuel_type}</span>
          <span>⚙️ {car.transmission}</span>
          <span>🛣️ {car.mileage.toLocaleString()} կմ</span>
        </div>
        <div className="car-footer">
          <span className="car-price">${car.price.toLocaleString()}</span>
          <Link to={`/car/${car.id}`} className="details-link">Մանրամասն</Link>
        </div>
      </div>
    </div>
  );
};

export default CarCard;
