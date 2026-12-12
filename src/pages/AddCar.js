import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createCar, uploadImage } from '../services/carService';
import ImageSlider from '../components/ImageSlider';
import { Loader2, Upload, X } from 'lucide-react';
import './AddCar.css';

const AddCar = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState([]);
  const [mainImage, setMainImage] = useState('');
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    year: '',
    price: '',
    mileage: '',
    engine_volume: '',
    horsepower: '',
    fuel_type: '',
    transmission: '',
    body_type: '',
    color: '',
    condition: 'Used',
    country: '',
    description: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    setLoading(true);
    try {
      const uploadPromises = files.map(file => uploadImage(file));
      const uploadedUrls = await Promise.all(uploadPromises);
      
      setImages(prev => {
        const newImages = [...prev, ...uploadedUrls];
        if (!mainImage && newImages.length > 0) {
          setMainImage(newImages[0]);
        }
        return newImages;
      });
    } catch (error) {
      console.error('Error uploading images:', error);
      alert('Failed to upload images');
    } finally {
      setLoading(false);
    }
  };

  const removeImage = (urlToRemove) => {
    setImages(prev => prev.filter(url => url !== urlToRemove));
    if (mainImage === urlToRemove) {
      const remaining = images.filter(url => url !== urlToRemove);
      setMainImage(remaining.length > 0 ? remaining[0] : '');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (images.length === 0) {
      alert('Please upload at least one image');
      return;
    }

    setLoading(true);
    try {
      const carData = {
        ...formData,
        year: parseInt(formData.year),
        price: parseFloat(formData.price),
        mileage: parseInt(formData.mileage),
        horsepower: parseInt(formData.horsepower),
        images: images,
        main_image: mainImage || images[0]
      };

      await createCar(carData);
      navigate('/');
    } catch (error) {
      console.error('Error creating car:', error);
      alert('Failed to add car. Check console for details.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container add-car-page">
      <h1>Ավելացնել նոր մեքենա</h1>
      <form onSubmit={handleSubmit} className="add-car-form">
        <div className="form-section">
          <h2>Տեխնիկական տվյալներ</h2>
          <div className="form-grid">
            <div className="form-group">
              <label>Մակնիշ *</label>
              <input type="text" name="brand" value={formData.brand} onChange={handleChange} required placeholder="e.g. BMW" />
            </div>
            <div className="form-group">
              <label>Մոդել *</label>
              <input type="text" name="model" value={formData.model} onChange={handleChange} required placeholder="e.g. X5" />
            </div>
            <div className="form-group">
              <label>Տարեթիվ *</label>
              <input type="number" name="year" value={formData.year} onChange={handleChange} required placeholder="2023" />
            </div>
            <div className="form-group">
              <label>Գին (USD) *</label>
              <input type="number" name="price" value={formData.price} onChange={handleChange} required placeholder="50000" />
            </div>
            <div className="form-group">
              <label>Վազք (կմ) *</label>
              <input type="number" name="mileage" value={formData.mileage} onChange={handleChange} required placeholder="10000" />
            </div>
            <div className="form-group">
              <label>Շարժիչի ծավալ *</label>
              <input type="text" name="engine_volume" value={formData.engine_volume} onChange={handleChange} required placeholder="3.0L" />
            </div>
            <div className="form-group">
              <label>Ձիաուժ *</label>
              <input type="number" name="horsepower" value={formData.horsepower} onChange={handleChange} required placeholder="300" />
            </div>
            <div className="form-group">
              <label>Վառելիքի տեսակ *</label>
              <select name="fuel_type" value={formData.fuel_type} onChange={handleChange} required>
                <option value="">Ընտրել</option>
                <option value="Benzin">Բենզին</option>
                <option value="Diesel">Դիզել</option>
                <option value="Gas">Գազ</option>
                <option value="Hybrid">Հիբրիդ</option>
                <option value="Electric">Էլեկտրական</option>
              </select>
            </div>
            <div className="form-group">
              <label>Փոխանցման տուփ *</label>
              <select name="transmission" value={formData.transmission} onChange={handleChange} required>
                <option value="">Ընտրել</option>
                <option value="Automatic">Ավտոմատ</option>
                <option value="Manual">Մեխանիկական</option>
                <option value="Tiptronic">Տիպտրոնիկ</option>
              </select>
            </div>
            <div className="form-group">
              <label>Թափքի տեսակ *</label>
              <input type="text" name="body_type" value={formData.body_type} onChange={handleChange} required placeholder="Sedan" />
            </div>
            <div className="form-group">
              <label>Գույն *</label>
              <input type="text" name="color" value={formData.color} onChange={handleChange} required placeholder="Black" />
            </div>
            <div className="form-group">
              <label>Վիճակ *</label>
              <select name="condition" value={formData.condition} onChange={handleChange} required>
                <option value="New">Նոր</option>
                <option value="Used">Օգտագործված</option>
              </select>
            </div>
            <div className="form-group">
              <label>Երկիր *</label>
              <input type="text" name="country" value={formData.country} onChange={handleChange} required placeholder="Armenia" />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h2>Նկարագրություն</h2>
          <textarea 
            name="description" 
            value={formData.description} 
            onChange={handleChange} 
            rows="5" 
            placeholder="Մանրամասն նկարագրեք մեքենան..."
          ></textarea>
        </div>

        <div className="form-section">
          <h2>Նկարներ</h2>
          <div className="image-upload-wrapper">
            <label className="upload-btn">
              <Upload size={20} />
              Ավելացնել նկարներ
              <input type="file" multiple accept="image/*" onChange={handleImageChange} hidden />
            </label>
            {loading && <div className="loading-indicator"><Loader2 className="animate-spin" /> Վերբեռնվում է...</div>}
          </div>

          {images.length > 0 && (
            <div className="image-preview-section">
              <p className="instruction">Ընտրեք հիմնական նկարը սլայդերում:</p>
              <ImageSlider 
                images={images} 
                editable={true} 
                onMainImageSelect={setMainImage} 
                selectedMainImage={mainImage}
              />
              <div className="image-list">
                {images.map(img => (
                  <div key={img} className="image-item">
                    <img src={img} alt="Preview" />
                    <button type="button" onClick={() => removeImage(img)} className="remove-img">
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? <Loader2 className="animate-spin" /> : 'Հրապարակել'}
        </button>
      </form>
    </div>
  );
};

export default AddCar;
