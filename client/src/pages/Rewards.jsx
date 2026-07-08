import { useState } from "react";

function Rewards() {
  const [points, setPoints] = useState(120);
  const [coupon, setCoupon] = useState("");

  const redeemCoupon = () => {
    if (points < 50) {
      alert("Not enough points!");
      return;
    }

    setPoints(points - 50);
    setCoupon("CHAI50");
    alert("Coupon Redeemed Successfully!");
  };

  return (
    <div className="container">
      <h2>🎁 Rewards</h2>

      <div className="shop-card">
        <h3>Your Points</h3>
        <h1>{points}</h1>

        <button onClick={redeemCoupon}>
          Redeem 50 Points
        </button>

        {coupon && (
          <>
            <hr style={{ margin: "20px 0" }} />

            <h3>Your Coupon</h3>

            <h2 style={{ color: "#6f4e37" }}>
              {coupon}
            </h2>
          </>
        )}
      </div>
    </div>
  );
}

export default Rewards;