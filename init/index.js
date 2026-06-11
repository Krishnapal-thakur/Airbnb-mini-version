
require("dotenv").config({ path: "../.env" });

const mongoose = require("mongoose");
const initdata = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = process.env.ATLASDB_URL;

main()
  .then(() => {
    console.log("connected to DB");
    initDB(); // IMPORTANT: run AFTER connection
  })
  .catch((err) => {
    console.log("DB connection error:", err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}


const OWNER_ID = "6a1030d93698a6937732ec2d";

const initDB = async () => {
  await Listing.deleteMany({});
  console.log("old data deleted");

  const safeData = initdata.data.map((obj) => ({
    ...obj,

    owner: OWNER_ID,   // ✅ SAME OWNER FOR ALL LISTINGS

    geometry: obj.geometry || {
      type: "Point",
      coordinates: [0, 0],
    },
  }));

  await Listing.insertMany(safeData);
  console.log("data was initialized successfully");
};
