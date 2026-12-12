import React, { useState, useEffect } from 'react';
import { getCars, deleteCar } from '../services/carService';
import { Link } from 'react-router-dom';
import { Edit2, Trash2, Plus, Loader2 } from 'lucide-react';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      const data = await getCars();
      setCars(data);
    } catch (error) {
      console.error('Error fetching cars:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this car?')) {
      try {
        await deleteCar(id);
        setCars(cars.filter(car => car.id !== id));
      } catch (error) {
        console.error('Error deleting car:', error);
        alert('Failed to delete car');
      }
    }
  };

  if (loading) return <div className="admin-loading"><Loader2 className="animate-spin" /></div>;

  return (
    <div className="container admin-dashboard">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <Link to="/add-car" className="add-btn">
          <Plus size={20} /> Ավելացնել
        </Link>
      </div>

      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Brand & Model</th>
              <th>Year</th>
              <th>Price</th>
              <th>Mileage</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {cars.map(car => (
              <tr key={car.id}>
                <td>
                  <img src={car.main_image} alt={car.model} className="admin-thumb" />
                </td>
                <td>{car.brand} {car.model}</td>
                <td>{car.year}</td>
                <td>${car.price.toLocaleString()}</td>
                <td>{car.mileage.toLocaleString()} km</td>
                <td className="actions">
                  <Link to={`/edit-car/${car.id}`} className="edit-action" title="Edit">
                    <Edit2 size={18} />
                  </Link>
                  <button onClick={() => handleDelete(car.id)} className="delete-action" title="Delete">
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
