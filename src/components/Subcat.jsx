import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Subcat.css';
import { Link } from 'react-router-dom';
const Subcat = () => {
  const [activeCategory, setActiveCategory] = useState(null);
  const navigate = useNavigate();

  const categories = [
    {
      id: 1,
      name: 'Headsets',
      price: 'Starting 1599',
      image: '/images/Headsets.jpg',
      description: 'High-quality audio headsets for your mobile devices',
     
    },
    {
      id: 2,
      name: 'Mobile & Accessories',
      price: 'Starting 1149',
      image: '/images/Mobile.jpg',
      description: 'Fast charging solutions for all devices',
     
    },
    {
      id: 3,
      name: 'Cases & Covers',
      price: 'Starting 1129',
      image: '/images/Cases & Covers.jpg',
      description: 'Protective cases and covers for your phone',
      
    },
    {
      id: 4,
      name: 'Cables',
      price: 'Starting 199',
      image: '/images/Accessories and cable.jpg',
      description: 'Durable charging and data cables',
      
    },
    {
      id: 5,
      name: 'Mobile Holders & More',
      price: 'Starting 1109',
      image: '/images/Mobile Holders & More.jpg',
      description: 'Car mounts and phone holders',
      
    },
    {
      id: 6,
      name: 'Screen Protectors',
      price: 'Starting 199',
      image: '/images/Screen Protectors.jpg',
      description: 'Tempered glass and film screen protectors',
     
    }
  ];

  const handleCategoryClick = (category) => {
    setActiveCategory(category.id);
    // Navigate to products page with category information
   /* navigate('/Products', { 
      state: { 
        category: category.name,
        categoryData: category
      }
    });*/
  };

  const handleSeeAllOffers = () => {
    /*navigate('/Products', { state: { showAll: true } });*/
  };

  return (
    <div className="mobile-accessories">
      <header className="deals-header">
        <h1>Up to 80% off | Deals on mobile accessories</h1>
       <Link to="/Product" className="see-all-btn">
  See all offers
</Link>
      </header>

      <div className="categories-grid">
        {categories.map(category => (
          <div 
            key={category.id}
            className={`category-card ${activeCategory === category.id ? 'active' : ''}`}
            onClick={() => handleCategoryClick(category)}
          >
            <div className="category-image">
              <img src={category.image} alt={category.name} />
            </div>

            <div className="category-info">
              <h3>{category.name}</h3>
              <p className="price">{category.price}</p>
              <p className="description">{category.description}</p>
              {/*<button className="view-products-btn">View Products →</button>*/}
              <Link to="/Product" className="view-products-btn">
                        View Products→
                    </Link>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default Subcat;

{/*import React, { useState } from 'react';
import './Subcat.css';


const Subcat = () => {
  const [activeCategory, setActiveCategory] = useState(null);

  const categories = [
    {
      id: 1,
      name: 'Headsets',
      price: 'Starting 1599',
      image: '/images/headset.jpg',
      description: 'High-quality audio headsets for your mobile devices'
      
    },
    {
      id: 2,
      name: 'Charging Accessories',
      price: 'Starting 1149',
      image: 'https://via.placeholder.com/200x200?text=Chargers',
      description: 'Fast charging solutions for all devices'
    },
    {
      id: 3,
      name: 'Cases & Covers',
      price: 'Starting 1129',
      image: 'https://via.placeholder.com/200x200?text=Cases',
      description: 'Protective cases and covers for your phone'
    },
    {
      id: 4,
      name: 'Cables',
      price: 'Starting 199',
      image: 'https://via.placeholder.com/200x200?text=Cables',
      description: 'Durable charging and data cables'
    },
    {
      id: 5,
      name: 'Mobile Holders & More',
      price: 'Starting 1109',
      image: 'https://via.placeholder.com/200x200?text=Holders',
      description: 'Car mounts and phone holders'
    },
    {
      id: 6,
      name: 'Screen Protectors',
      price: 'Starting 199',
      image: 'https://via.placeholder.com/200x200?text=Protectors',
      description: 'Tempered glass and film screen protectors'
    }
  ];

  const handleCategoryClick = (categoryId) => {
    setActiveCategory(categoryId);
    // In a real app, you would navigate to the category page
    console.log(`Navigating to category: ${categoryId}`);
  };

  const handleSeeAllOffers = () => {
    console.log('Navigating to all offers page');
  };

  return (
    <div className="mobile-accessories">
      <header className="deals-header">
        <h1>Up to 80% off | Deals on mobile accessories</h1>
        <button className="see-all-btn" onClick={handleSeeAllOffers}>
          See all offers
        </button>
      </header>

      <div className="categories-grid">
        {categories.map(category => (
          <div 
            key={category.id}
            className={`category-card ${activeCategory === category.id ? 'active' : ''}`}
            onClick={() => handleCategoryClick(category.id)}
          >
            <div className="category-image">
              <img src={category.image} alt={category.name} />
            </div>
            <div className="category-info">
              <h3>{category.name}</h3>
              <p className="price">{category.price}</p>
              <p className="description">{category.description}</p>
            </div>
          </div>
        ))}
      </div>

      {activeCategory && (
        <div className="category-detail">
          <h2>Browse {categories.find(cat => cat.id === activeCategory)?.name}</h2>
          <p>You would see detailed products for this category here.</p>
        </div>
      )}
    </div>
  );
};

export default Subcat;*/}