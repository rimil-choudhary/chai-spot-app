import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function Home() {
  const [shops, setShops] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchShops();
  }, []);

 const fetchShops = async () => {
  try {
    const res = await API.get("/shops");

    if (res.data.data.length > 0) {
      setShops(res.data.data);
    } else {
      // Temporary demo data
      setShops([
        {
          _id: "1",
          name: "Sharma Tea Stall",
          address: "Connaught Place, Delhi",
          description: "Best Ginger Chai",
          averageRating: 4.5,
        },
      ]);
    }
  } catch (error) {
    console.error(error);

    // Fallback if backend fails
    setShops([
      {
        _id: "1",
        name: "Sharma Tea Stall",
        address: "Connaught Place, Delhi",
        description: "Best Ginger Chai",
        averageRating: 4.5,
      },
    ]);
  } finally {
    setLoading(false);
  }
};
  if (loading) {
    return (
      <div className="container">
        <h2>Loading...</h2>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>☕ Nearby Chai Shops</h1>

      {shops.length === 0 ? (
        <p>No shops available.</p>
      ) : (
        <div className="shop-grid">
          {shops.map((shop) => (
            <Link
              key={shop._id}
              to={`/shop/${shop._id}`}
              className="shop-link"
            >
              <div className="shop-card">
                <h3>{shop.name}</h3>

                <p>
                  <strong>📍</strong> {shop.address}
                </p>

                <p>{shop.description}</p>

                <p>⭐ {shop.averageRating || 0}</p>

                <button>View Details</button>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;