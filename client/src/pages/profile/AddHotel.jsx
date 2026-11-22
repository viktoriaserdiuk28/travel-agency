import { useState } from "react";
function AddHotel({ setInitialHotels }) {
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
    <>
      <h2>Add new hotel</h2>
      <form onSubmit={(e) => handleAddNewHotel(e)}>
        <label>name</label>
        <input
          type="text"
          name="name"
          value={newHotelData.name}
          onChange={(e) => handleNewHotelData(e.target.name, e.target.value)}
        />

        <label>country</label>
        <input
          type="text"
          name="country"
          value={newHotelData.country}
          onChange={(e) => handleNewHotelData(e.target.name, e.target.value)}
        />

        <label>city</label>
        <input
          type="text"
          name="city"
          value={newHotelData.city}
          onChange={(e) => handleNewHotelData(e.target.name, e.target.value)}
        />

        <label>max amount of guests</label>
        <input
          type="number"
          name="max_guests"
          value={newHotelData.max_guests}
          onChange={(e) => handleNewHotelData(e.target.name, e.target.value)}
        />

        <label>price</label>
        <input
          type="number"
          step="0.01"
          name="price"
          value={newHotelData.price}
          onChange={(e) => handleNewHotelData(e.target.name, e.target.value)}
        />

        <label>image</label>
        <input
          type="text"
          name="image_url"
          value={newHotelData.image_url}
          onChange={(e) => handleNewHotelData(e.target.name, e.target.value)}
        />
        <button>save new hotel</button>
      </form>
    </>
  );
}
export default AddHotel;
