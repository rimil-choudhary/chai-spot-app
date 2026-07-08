const Shop = require("../models/Shop");
const axios = require("axios");

// Add Shop
const addShop = async (req, res) => {
  try {
    const { name, address, description, photo } = req.body;

    // Get coordinates from Mapbox
    const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
      address
    )}.json?access_token=${process.env.MAPBOX_TOKEN}`;

    const response = await axios.get(url);

    if (!response.data.features.length) {
      return res.status(404).json({
        success: false,
        message: "Address not found",
      });
    }

    const [longitude, latitude] = response.data.features[0].center;

    const shop = await Shop.create({
      name,
      address,
      description,
      photo,
      latitude,
      longitude,
    });

    res.status(201).json({
      success: true,
      data: shop,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Shops
const getAllShops = async (req, res) => {
  try {
    const shops = await Shop.find();

    res.json({
      success: true,
      count: shops.length,
      data: shops,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Single Shop
const getShopById = async (req, res) => {
  try {
    const shop = await Shop.findById(req.params.id);

    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "Shop not found",
      });
    }

    res.json({
      success: true,
      data: shop,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  addShop,
  getAllShops,
  getShopById,
};