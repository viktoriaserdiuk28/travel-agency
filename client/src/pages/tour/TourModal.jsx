import { useState } from "react";
import "../hotelTourModalAddEdit.css";
import Button from "../../components/common/Button";
function TourModal({ setInitialTours, setIsTourFormOpen, selectedModalTour }) {
  const [newTourData, setNewTourData] = useState({
    name: "",
    country: "",
    group_size: "",
    min_age: "",
    max_age: "",
    price: "",
    duration: "",
    rate: null,
    image_url: "",
  });

  function handleNewTourData(name, value) {
    setNewTourData({ ...newTourData, [name]: value });
  }

  function handleAddNewTour(e) {
    e.preventDefault();

    fetch("http://localhost:3000/tours", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTourData),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("error add new tour");
        } else {
          return res.json();
        }
      })
      .then((data) => {
        setInitialTours((prevTours) => [...prevTours, data]);
        setNewTourData({
          name: "",
          country: "",
          group_size: "",
          min_age: "",
          max_age: "",
          price: "",
          duration: "",
          rate: null,
          image_url: "",
        });
      })
      .catch((err) => {
        console.error("fetch error: ", err);
      });
  }

  return (
    <div className="tour-modal-overlay-add-edit">
      <div className="tour-modal-add-edit">
        <div className="tour-modal-info">
          <h2>{selectedModalTour === null ? "Add new tour" : "Edit tour"}</h2>

          <form onSubmit={(e) => handleAddNewTour(e)}>
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={newTourData.name}
              onChange={(e) => handleNewTourData(e.target.name, e.target.value)}
            />

            <label>Country</label>
            <input
              type="text"
              name="country"
              value={newTourData.country}
              onChange={(e) => handleNewTourData(e.target.name, e.target.value)}
            />

            <label>Group size</label>
            <input
              type="number"
              name="group_size"
              value={newTourData.group_size}
              onChange={(e) => handleNewTourData(e.target.name, e.target.value)}
            />

            <label>Min age</label>
            <input
              type="number"
              name="min_age"
              value={newTourData.min_age}
              onChange={(e) => handleNewTourData(e.target.name, e.target.value)}
            />

            <label>Max age</label>
            <input
              type="number"
              name="max_age"
              value={newTourData.max_age}
              onChange={(e) => handleNewTourData(e.target.name, e.target.value)}
            />

            <label>Price</label>
            <input
              type="number"
              step="0.01"
              name="price"
              value={newTourData.price}
              onChange={(e) => handleNewTourData(e.target.name, e.target.value)}
            />

            <label>Duration</label>
            <input
              type="number"
              name="duration"
              value={newTourData.duration}
              onChange={(e) => handleNewTourData(e.target.name, e.target.value)}
            />

            <label>Image</label>
            <input
              type="text"
              name="image_url"
              value={newTourData.image_url}
              onChange={(e) => handleNewTourData(e.target.name, e.target.value)}
            />

            <div className="tour-modal-buttons">
              <Button
                height="40px"
                width="170px"
                fontSize="16px"
                borderRadius="8px"
                fontWeight="600"
                bgColor="#358B7D"
                type="submit"
              >
                {selectedModalTour === null ? "Save" : "Edit"}
              </Button>
              <Button
                height="40px"
                width="170px"
                fontSize="16px"
                borderRadius="8px"
                fontWeight="600"
                bgColor="#5384c0"
                className="hotel-modal-cancel-button"
                onClick={() => {
                  // setDeletionId(null);
                  setIsTourFormOpen(false);
                }}
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default TourModal;
