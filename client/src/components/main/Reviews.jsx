import { useEffect } from "react";
// import Button from "../common/Button";
import Review from "./Review";
import { useState } from "react";
import ReviewButton from "../common/ReviewButton";
function Reviews() {
  const [allReviews, setAllReviews] = useState([]);
  const [reviewIndex, setReviewIndex] = useState(0);

  useEffect(() => {
    fetch("http://localhost:3000/reviews")
      .then((res) => {
        if (!res.ok) {
          throw new Error("get all review error");
        } else {
          return res.json();
        }
      })
      .then((data) => {
        setAllReviews(data);
      })
      .catch((err) => console.error("get reviews error: ", err));
  }, []);

  return (
    <div className="reviews-container">
      <div className="reviews-container-info">
        <div className="reviews-container-info-text">
          <h2>What our travelers say</h2>
          <p>
            Read about the experiences of our travelers and see what makes their
            journeys special.
          </p>
        </div>

        <div className="reviews-container-info-button">
          <ReviewButton
            setReviewIndex={setReviewIndex}
            reviewIndex={reviewIndex}
            allReviews={allReviews}
          />
        </div>
      </div>

      <div className="reviews">
        {[...allReviews]
          .sort((a, b) => b.rating - a.rating)
          .map((review) => <Review key={review.id} review={review} />)
          .slice(reviewIndex, reviewIndex + 4)}
      </div>
    </div>
  );
}

export default Reviews;
