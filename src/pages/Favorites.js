import React, { useContext, useState, useEffect } from 'react';
import { FavoritesContext } from '../context/FavoritesContext';
import { getCars } from '../services/carService';
import CarCard from '../components/CarCard';
import { Loader2 } from 'lucide-react';
import './Favorites.css';

const Favorites = () => {
  const { favorites } = useContext(FavoritesContext);
  const [favoriteCars, setFavoriteCars] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchFavoriteCars = async () => {
      try {
        const allCars = await getCars();
        const filtered = allCars.filter(car => favorites.includes(car.id));
        setFavoriteCars(filtered);
      } catch (error) {
        console.error('Error fetching favorite cars:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFavoriteCars();
  }, [favorites]);

  if (loading) return <div className="admin-loading"><Loader2 className="animate-spin" /></div>;

  return (
    <div className="favorites-page container">
      <h1>Իմ ընտրածները</h1>
      
      {favoriteCars.length > 0 ? (
        <div className="cars-grid">
          {favoriteCars.map(car => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      ) : (
        <div className="no-favorites">
          <p>Դուք դեռ չունեք ընտրված մեքենաներ:</p>
        </div>
      )}
    </div>
  );
};

export default Favorites;
