import { createCar } from './services/carService';

const sampleCars = [
  {
    brand: 'Peugeot',
    model: '406',
    year: 2002,
    price: 4500,
    mileage: 210000,
    engine_volume: '2.0L',
    horsepower: 136,
    fuel_type: 'Benzin',
    transmission: 'Manual',
    body_type: 'Sedan',
    color: 'Silver',
    condition: 'Used',
    country: 'France',
    description: 'Iconic Peugeot 406 in excellent condition. Well maintained, clean interior. Known for its comfortable ride and classic design from the Taxi movie era.',
    images: [
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1542362567-b052df390ebc?auto=format&fit=crop&q=80&w=1000'
    ],
    main_image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1000'
  },
  {
    brand: 'Mercedes-Benz',
    model: 'ML W163',
    year: 2004,
    price: 8500,
    mileage: 250000,
    engine_volume: '3.7L',
    horsepower: 235,
    fuel_type: 'Benzin',
    transmission: 'Automatic',
    body_type: 'SUV',
    color: 'Black',
    condition: 'Used',
    country: 'Germany',
    description: 'Rugged Mercedes-Benz ML350 (W163 facelift). Full leather interior, 4WD system works perfectly. Great for both city and off-road driving.',
    images: [
      'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=1000'
    ],
    main_image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=1000'
  },
  {
    brand: 'Opel',
    model: 'Zafira',
    year: 2008,
    price: 6200,
    mileage: 180000,
    engine_volume: '1.8L',
    horsepower: 140,
    fuel_type: 'Benzin',
    transmission: 'Manual',
    body_type: 'MPV',
    color: 'Grey',
    condition: 'Used',
    country: 'Germany',
    description: 'Perfect family car with 7 seats. Practical, reliable, and fuel-efficient. Large trunk space when seats are folded.',
    images: [
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=1000'
    ],
    main_image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=1000'
  }
];

export const seedCars = async () => {
  console.log('Seeding cars...');
  for (const car of sampleCars) {
    try {
      await createCar(car);
      console.log(`Added ${car.brand} ${car.model}`);
    } catch (e) {
      console.error(`Failed to add ${car.brand} ${car.model}`, e);
    }
  }
};
