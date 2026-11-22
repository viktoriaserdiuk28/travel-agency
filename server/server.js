const hotelRoute = require("./routes/hotelRoute");
const tourRoute = require("./routes/tourRoute");
const reviewRoute = require("./routes/reviewRoute");
const favoriteRoute = require("./routes/favoriteRoute");
const userRoute = require("./routes/userRoute");
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(cookieParser());

app.use("/", hotelRoute);
app.use("/", tourRoute);
app.use("/", reviewRoute);
app.use("/", favoriteRoute);
app.use("/", userRoute);

app.listen(3000, () => {
  console.log("Server has started!");
});
