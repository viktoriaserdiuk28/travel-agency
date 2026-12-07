import TourCard from "../../components/main/TourCard";
import { Link, useSearchParams } from "react-router-dom";
import { useState } from "react";
import Button from "../../components/common/Button";
import "../hotelsTours.css";
import Modal from "react-modal";
import Select from "react-select";
import notFound from "../../assets/icons/notFound.png";
import TourModal from "./TourModal";

function Tours({
  initialTours,
  setInitialTours,
  reviewsData,
  handleAddNewFavoriteTour,
  favoriteTours,
  handleDeleteFavoriteTour,
}) {
  const [deletionId, setDeletionId] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isTourFormOpen, setIsTourFormOpen] = useState(false);
  const [selectedModalTour, setSelectedModalTour] = useState(null); // null - add   object - edit

  const [searchParams] = useSearchParams();
  const country = searchParams.get("country");
  const travelers = searchParams.get("travelers");

  const [tourData, setTourData] = useState({
    min_price: "",
    max_price: "",
    age: "",
    duration: "",
  });

  const countryArray = country ? country.split(",") : [];
  const allCountries = countryArray.map((country) => ({
    value: country,
    label: country,
  }));

  const [amountOfTravelers, setAmountOfTravelers] = useState(Number(travelers));
  const [selectedCountryTours, setSelectedCountryTours] =
    useState(allCountries);

  const [tourFilter, setTourFilter] = useState({
    amountOfTravelers: Number(travelers),
    selectedCountryTours: selectedCountryTours,
    min_price: "",
    max_price: "",
    age: "",
    duration: "",
  });

  const [tourSort, setTourSort] = useState("null");
  const [searchTourName, setSearchTourName] = useState("");

  function handleSearchTourName(value) {
    setSearchTourName(value);
  }

  function handleApplyTourFilter(e) {
    e.preventDefault();
    setTourFilter({
      amountOfTravelers: amountOfTravelers,
      selectedCountryTours: selectedCountryTours,
      min_price: tourData.min_price,
      max_price: tourData.max_price,
      age: tourData.age,
      duration: tourData.duration,
    });
  }

  function handleCountryTours(selectedValue) {
    setSelectedCountryTours(selectedValue);
  }

  function handleSortTourData(value) {
    setTourSort(value);
  }

  const tourCountryOptions = [
    ...new Set(initialTours.map((tours) => tours.country)),
  ].map((tour) => ({
    label: tour,
    value: tour,
  }));

  function handleTourData(value, name) {
    setTourData({ ...tourData, [name]: value });
  }

  function handleAddTraveler(e) {
    e.preventDefault();
    if (amountOfTravelers < 20) {
      setAmountOfTravelers((prev) => prev + 1);
    }
  }
  function handleDeleteTraveler(e) {
    e.preventDefault();
    if (amountOfTravelers > 0) {
      setAmountOfTravelers((prev) => prev - 1);
    }
  }

  function handleModalIsOpen() {
    setIsDeleteModalOpen(true);
  }

  function handleToursDelete(id) {
    fetch(`http://localhost:3000/tours/${id}`, { method: "DELETE" }).then(
      (res) => {
        if (res.ok) {
          setInitialTours((tours) => tours.filter((tour) => tour.id !== id));
        } else {
          throw new Error("tourDelete fetch error");
        }
      },
    );
  }

  const toursWithRating = initialTours.map((tours) => {
    const tourReviews = reviewsData.filter(
      (review) => review.tour_id === tours.id,
    );

    const tourAverageRating =
      tourReviews.length > 0
        ? tourReviews.reduce((acc, curr) => acc + curr.rating, 0) /
          tourReviews.length
        : null;

    return { ...tours, tourAverageRating: tourAverageRating };
  });

  const searchTours =
    searchTourName.length > 0
      ? toursWithRating.filter((tour) => tour.name.includes(searchTourName))
      : toursWithRating;

  const sortedTours =
    tourSort === "priceFromHighToLow"
      ? [...searchTours].sort((a, b) => b.price - a.price)
      : tourSort === "priceFromLowToHigh"
        ? [...searchTours].sort((a, b) => a.price - b.price)
        : tourSort === "ratingFromHighToLow"
          ? [...searchTours].sort(
              (a, b) => b.tourAverageRating - a.tourAverageRating,
            )
          : tourSort === "ratingFromLowToHigh"
            ? [...searchTours].sort(
                (a, b) => a.tourAverageRating - b.tourAverageRating,
              )
            : tourSort === "groupSizeFromLargeToSmall"
              ? [...searchTours].sort((a, b) => b.group_size - a.group_size)
              : tourSort === "groupSizeFromSmallToLarge"
                ? [...searchTours].sort((a, b) => a.group_size - b.group_size)
                : [...searchTours];

  const filteredTours = sortedTours.filter(
    (tour) =>
      tourFilter.amountOfTravelers <= tour.group_size &&
      (tourFilter.selectedCountryTours.length === 0
        ? true
        : tourFilter.selectedCountryTours.some(
            (country) => country.value === tour.country,
          )) &&
      (tourFilter.min_price === ""
        ? true
        : Number(tour.price) >= Number(tourFilter.min_price)) &&
      (tourFilter.max_price === ""
        ? true
        : Number(tour.price) <= Number(tourFilter.max_price)) &&
      (tourFilter.duration === ""
        ? true
        : Number(tourFilter.duration) === Number(tour.duration)) &&
      (tourFilter.age === ""
        ? true
        : Number(tourFilter.age) >= Number(tour.min_age) &&
          Number(tourFilter.age) <= Number(tour.max_age)),
  );

  return (
    <div className="tours-container">
      <div className="tour-container-sort-search">
        <div className="tours-container-sort">
          <select onChange={(e) => handleSortTourData(e.target.value)}>
            <option value="null">Sort tours</option>
            <option value="priceFromHighToLow">Price (from high to low)</option>
            <option value="priceFromLowToHigh">Price (from low to high)</option>
            <option value="ratingFromHighToLow">
              Rating (from high to low)
            </option>
            <option value="ratingFromLowToHigh">
              Rating (from low to high)
            </option>
            <option value="groupSizeFromLargeToSmall">
              Group size (from large to small)
            </option>
            <option value="groupSizeFromSmallToLarge">
              Group size (from small to large)
            </option>
          </select>
        </div>
        <div className="tours-container-search">
          <input
            type="search"
            value={searchTourName}
            placeholder="Tour name..."
            onChange={(e) => handleSearchTourName(e.target.value)}
          />
        </div>
      </div>
      <div className="tour-container">
        <div className="tour-container-filter">
          <form onSubmit={(e) => handleApplyTourFilter(e)}>
            <div>
              <p>Selected country</p>
              <Select
                isMulti
                options={tourCountryOptions}
                value={selectedCountryTours}
                onChange={handleCountryTours}
                placeholder="Select city"
              />
            </div>
            <div>
              <p>Number of travelers</p>
              <div className="tour-container-option-travelers">
                <button onClick={(e) => handleDeleteTraveler(e)}>-</button>
                <p>{amountOfTravelers}</p>
                <button onClick={(e) => handleAddTraveler(e)}>+</button>
              </div>
            </div>

            <div className="tour-container-filter-duration">
              <div>
                <p>Duration (days)</p>
                <input
                  type="number"
                  value={tourData.duration}
                  name="duration"
                  onChange={(e) =>
                    handleTourData(e.target.value, e.target.name)
                  }
                />
              </div>
            </div>

            <div className="tour-container-filter-prices">
              <p>Price</p>
              <div className="tour-container-filter-price">
                <div>
                  <p>Minimum ($)</p>
                  <input
                    type="number"
                    value={tourData.min_price}
                    name="min_price"
                    onChange={(e) =>
                      handleTourData(e.target.value, e.target.name)
                    }
                  />
                </div>
                <div>
                  <p>Maximum ($)</p>
                  <input
                    type="number"
                    value={tourData.max_price}
                    name="max_price"
                    onChange={(e) =>
                      handleTourData(e.target.value, e.target.name)
                    }
                  />
                </div>
              </div>
            </div>

            <div className="tour-container-filter-age">
              <div>
                <p>Age</p>
                <input
                  type="number"
                  value={tourData.age}
                  name="age"
                  onChange={(e) =>
                    handleTourData(e.target.value, e.target.name)
                  }
                />
              </div>
            </div>
            <button className="tour-container-filter-apply-button">
              Apply filters
            </button>
          </form>

          {isTourFormOpen && (
            <TourModal
              setIsTourFormOpen={setIsTourFormOpen}
              setInitialTours={setInitialTours}
              selectedModalTour={selectedModalTour}
              setSelectedModalTour={setSelectedModalTour}
            />
          )}
        </div>

        <div className="tour-container-tour-card">
          <div className="tour-container-tour-card-button">
            <Button
              height="40px"
              width="170px"
              fontSize="16px"
              borderRadius="8px"
              fontWeight="600"
              fontFamily="Poppins, sans-serif"
              bgColor="#358B7D"
              onClick={() => setIsTourFormOpen(true)}
            >
              Add new tour
            </Button>
          </div>

          {filteredTours.length !== 0 ? (
            filteredTours.map((tours) => (
              <TourCard
                key={tours.id}
                name={tours.name}
                country={tours.country}
                group_size={tours.group_size}
                min_age={tours.min_age}
                max_age={tours.max_age}
                price={tours.price}
                duration={tours.duration}
                image_url={tours.image_url}
                tourAverageRating={tours.tourAverageRating}
                handleAddNewFavoriteTour={() =>
                  handleAddNewFavoriteTour(tours.id)
                }
                variant="catalog"
                favoriteTours={favoriteTours}
                favoriteToursId={tours.id}
                handleDeleteFavoriteTour={() =>
                  handleDeleteFavoriteTour(tours.id)
                }
                type="tour"
              >
                <div className="tour-card-buttons">
                  <div className="tour-card-edit-delete-button">
                    <Button
                      bgColor="#c06a53"
                      height="40px"
                      width="170px"
                      fontSize="16px"
                      borderRadius="8px"
                      fontWeight="600"
                      fontFamily="Poppins, sans-serif"
                      onClick={() => {
                        setDeletionId(tours.id);
                        handleModalIsOpen();
                      }}
                    >
                      Delete
                    </Button>
                    <Button
                      bgColor="#C08B7D"
                      height="40px"
                      width="170px"
                      fontSize="16px"
                      borderRadius="8px"
                      fontWeight="600"
                      fontFamily="Poppins, sans-serif"
                    >
                      Edit
                    </Button>
                  </div>
                  {deletionId !== null && deletionId === tours.id && (
                    <Modal
                      className="tour-modal"
                      overlayClassName="modal-overlay"
                      isOpen={isDeleteModalOpen}
                    >
                      <div>
                        <p>Are you sure you want to delete this tour?</p>
                      </div>
                      <div className="modal-buttons">
                        <button
                          className="modal-delete-button"
                          onClick={() => {
                            handleToursDelete(deletionId);
                            setDeletionId(null);
                          }}
                        >
                          Delete
                        </button>
                        <button
                          className="modal-cancel-button"
                          onClick={() => {
                            setDeletionId(null);
                            setIsDeleteModalOpen(false);
                          }}
                        >
                          Cancel
                        </button>
                      </div>
                    </Modal>
                  )}

                  <div>
                    <Link
                      className="tour-card-details-link"
                      to={`/tours/${tours.id}`}
                    >
                      View details
                    </Link>
                  </div>
                </div>
              </TourCard>
            ))
          ) : (
            <div className="filter-tours-no-results">
              <p>No tours matching your request were found</p>
              <img src={notFound} alt="no results" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Tours;
