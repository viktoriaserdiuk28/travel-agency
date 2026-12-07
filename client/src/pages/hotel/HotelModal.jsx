import { useState } from "react";
import "../hotelTourModalAddEdit.css";
import Button from "../../components/common/Button";
function HotelModal({
  setInitialHotels,
  setIsHotelFormOpen,
  selectedModalHotel,
}) {
  const [newHotelData, setNewHotelData] = useState({
    name: "",
    country: "",
    city: "",
    max_guests: "",
    price: "",
    rate: null,
    image_url: "",
  });

  function handleNewHotelData(name, value) {
    setNewHotelData({
      ...newHotelData,
      [name]: value,
    });
  }

  function handleAddNewHotel(e) {
    e.preventDefault();

    fetch("http://localhost:3000/hotels", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newHotelData),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("error aa new hotel ");
        } else {
          return res.json();
        }
      })
      .then((data) => {
        setInitialHotels((prevHotels) => [...prevHotels, data]);
        setNewHotelData({
          name: "",
          country: "",
          city: "",
          max_guests: "",
          price: "",
          rate: null,
          image_url: "",
        });
      });
  }

  return (
    <div className="hotel-modal-overlay-add-edit">
      <div className="hotel-modal-add-edit">
        <div className="hotel-modal-info">
          <h2>
            {selectedModalHotel === null ? "Add new hotel" : "Edit hotel"}
          </h2>
          <form onSubmit={(e) => handleAddNewHotel(e)}>
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={newHotelData.name}
              onChange={(e) =>
                handleNewHotelData(e.target.name, e.target.value)
              }
            />

            <label>Country</label>
            <input
              type="text"
              name="country"
              value={newHotelData.country}
              onChange={(e) =>
                handleNewHotelData(e.target.name, e.target.value)
              }
            />

            <label>City</label>
            <input
              type="text"
              name="city"
              value={newHotelData.city}
              onChange={(e) =>
                handleNewHotelData(e.target.name, e.target.value)
              }
            />

            <label>Maximum number of guests</label>
            <input
              type="number"
              name="max_guests"
              value={newHotelData.max_guests}
              onChange={(e) =>
                handleNewHotelData(e.target.name, e.target.value)
              }
            />

            <label>Price</label>
            <input
              type="number"
              step="0.01"
              name="price"
              value={newHotelData.price}
              onChange={(e) =>
                handleNewHotelData(e.target.name, e.target.value)
              }
            />

            <label>Image</label>
            <input
              type="text"
              name="image_url"
              value={newHotelData.image_url}
              onChange={(e) =>
                handleNewHotelData(e.target.name, e.target.value)
              }
            />
            <div className="hotel-modal-buttons">
              <Button
                height="40px"
                width="170px"
                fontSize="16px"
                borderRadius="8px"
                fontWeight="600"
                bgColor="#358B7D"
                type="submit"
              >
                {selectedModalHotel === null ? "Save" : "Edit"}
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
                  setIsHotelFormOpen(false);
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
export default HotelModal;
