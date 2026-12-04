description: "Tolerates neglect and can grow in various conditions.",
                cost: "$10"
            },
            {
                name: "Snake Plant",
                image: "https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg",
                description: "Needs infrequent watering and is resilient to most pests.",
                cost: "$15"
            },
            {
                name: "Cast Iron Plant",
                image: "https://cdn.pixabay.com/photo/2017/02/16/18/04/cast-iron-plant-2072008_1280.jpg",
                description: "Hardy plant that tolerates low light and neglect.",
                cost: "$20"
            },
            {
                name: "Succulents",
                image: "https://cdn.pixabay.com/photo/2016/11/21/16/05/cacti-1846147_1280.jpg",
                description: "Drought-tolerant plants with unique shapes and colors.",
                cost: "$18"
            },
            {
                name: "Aglaonema",
                image: "https://cdn.pixabay.com/photo/2014/10/10/04/27/aglaonema-482915_1280.jpg",
                description: "Requires minimal care and adds color to indoor spaces.",
                cost: "$22"
            }
        ]
    }
];

const styleObj = {
    backgroundColor: '#4CAF50',
    color: '#fff',
    padding: '15px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '20px',
};

const styleObjUl = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '1100px',
};

const styleA = {
    color: 'white',
    fontSize: '30px',
    textDecoration: 'none',
};

const calculateTotalQuantity = () => {
    return cartItems ? cartItems.reduce((total, item) => total + item.quantity, 0) : 0;
};

const handleAddToCart = (product) => {
    dispatch(addItem(product));
    setAddedToCart((prevState) => ({
        ...prevState,
        [product.name]: true,
    }));
};

const handleHomeClick = (e) => {
    e.preventDefault();
    if (onHomeClick) {
        onHomeClick();
    }
};

const handleCartClick = (e) => {
    e.preventDefault();
    setShowCart(true);
};

const handlePlantsClick = (e) => {
    e.preventDefault();
    setShowCart(false);
};

const handleContinueShopping = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setShowCart(false);
};

const isInCart = (plantName) => {
    return Boolean(addedToCart[plantName]) || cartItems.some((item) => item.name === plantName);
};

return (
    <div>
        <div className="navbar" style={styleObj}>
            <div className="tag">
                <div className="luxury">
                    <img src="https://cdn.pixabay.com/photo/2020/08/05/13/12/eco-5465432_1280.png" alt="" />
                    <a href="/" onClick={(e) => handleHomeClick(e)}>
                        <div>
                            <h3 style={{ color: 'white' }}>Paradise Nursery</h3>
                            <i style={{ color: 'white' }}>Where Green Meets Serenity</i>
                        </div>
                    </a>
                </div>
            </div>
            <div style={styleObjUl}>
                <div>
                    <a href="#" onClick={(e) => handlePlantsClick(e)} style={styleA}>
                        Plants
                    </a>
                </div>
                <div>
                    <a href="#" onClick={(e) => handleCartClick(e)} style={styleA}>
                        <h1 className="cart" id="cart_quantity_count">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" id="IconChangeColor" height="68" width="68">
                                <rect width="156" height="156" fill="none"></rect>
                                <circle cx="80" cy="216" r="12"></circle>
                                <circle cx="184" cy="216" r="12"></circle>
                                <path d="M42.3,72H221.7l-26.4,92.4A15.9,15.9,0,0,1,179.9,176H84.1a15.9,15.9,0,0,1-15.4-11.6L32.5,37.8A8,8,0,0,0,24.

8,32H8" fill="none" stroke="#faf9f9" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" id="mainIconPathAttribute"></path>
                            </svg>
                            <span>{calculateTotalQuantity()}</span>
                        </h1>
                    </a>
                </div>
            </div>
        </div>

        {!showCart ? (
            <div className="product-grid">
                {plantsArray.map((categoryObj, index) => (
                    <div key={index}>
                        <h1>{categoryObj.category}</h1>
                        <div className="product-list">
                            {categoryObj.plants.map((plant, plantIndex) => {
                                const alreadyAdded = isInCart(plant.name);
                                return (
                                    <div className="product-card" key={plantIndex}>
                                        <img className="product-image" src={plant.image} alt={plant.name} />
                                        <div className="product-title">{plant.name}</div>
                                        <div className="product-price">{plant.cost}</div>
                                        <div className="product-description">{plant.description}</div>
                                        <button
                                            className="product-button"
                                            disabled={alreadyAdded}
                                            onClick={() => handleAddToCart(plant)}
                                        >
                                            {alreadyAdded ? "Added to Cart" : "Add to Cart"}
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
        ) : (
            <CartItem onContinueShopping={handleContinueShopping} />
        )}
    </div>
);
}

export default ProductList;
