import Button from "./Button";
import "./reviewButton.css";
function ReviewButton({ setReviewIndex, reviewIndex, allReviews }) {
  function handleNextReviewIndex() {
    if (allReviews.length - 4 > reviewIndex) {
      setReviewIndex((reviewIndex) => reviewIndex + 1);
    }
  }
  function handlePrevReviewIndex() {
    setReviewIndex((reviewIndex) => reviewIndex - 1);
  }

  return (
    <div className="review-button-container">
      <Button
        width="64px"
        height="64px"
        border="1px solid #C08B7D"
        borderRadius="12px"
        className="reviews-prev-button"
        onClick={reviewIndex !== 0 ? handlePrevReviewIndex : undefined}
      ></Button>

      <Button
        width="64px"
        height="64px"
        border="1px solid #C08B7D"
        borderRadius="12px"
        className="reviews-next-button"
        onClick={handleNextReviewIndex}
      ></Button>
    </div>
  );
}

export default ReviewButton;
