import { useState } from "react";
import { useParams } from "react-router-dom";

function ShopDetails() {
  const { id } = useParams();

  const [review, setReview] = useState({
    rating: "",
    comment: "",
  });

  const handleChange = (e) => {
    setReview({
      ...review,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Review Submitted!");

    console.log({
      shopId: id,
      ...review,
    });

    setReview({
      rating: "",
      comment: "",
    });
  };

  return (
    <div className="container">
      <div className="shop-card">
        <h2>☕ Sharma Tea Stall</h2>

        <p><strong>Address:</strong> Connaught Place, Delhi</p>

        <p><strong>Description:</strong> Best Ginger Chai</p>

        <p>⭐ 4.5</p>
      </div>

      <h2 style={{ marginTop: "20px" }}>Customer Reviews</h2>

      <div className="shop-card">
        <h4>Rahul</h4>
        <p>⭐⭐⭐⭐⭐</p>
        <p>Amazing chai and snacks.</p>
      </div>

      <div className="shop-card">
        <h4>Priya</h4>
        <p>⭐⭐⭐⭐</p>
        <p>Good ambience and tea.</p>
      </div>

      <h2 style={{ marginTop: "30px" }}>Add Review</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          name="rating"
          placeholder="Rating (1-5)"
          min="1"
          max="5"
          value={review.rating}
          onChange={handleChange}
          required
        />

        <br /><br />

        <textarea
          name="comment"
          placeholder="Write your review"
          value={review.comment}
          onChange={handleChange}
          rows="4"
          required
        />

        <br /><br />

        <button type="submit">Submit Review</button>
      </form>
    </div>
  );
}

export default ShopDetails;