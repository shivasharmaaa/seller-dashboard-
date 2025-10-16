const Items = require("../models/items");

const addItems = async (req, res) => {
  try {
    const { itemName, description, price, quantity } = req.body;

    if (!itemName || !description || !price || !quantity) {
      return res.status(400).json("all fields are required");
    }

    const addedItem = await Items.create({
      itemName: itemName,
      description: description,
      price: price,
      quantity: quantity,
    });

    res.status(201).json(addedItem);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const updateItems = async (req, res) => {
  try {
    const { id } = req.params;
    const { quantity } = req.body;

    const updatedItem = await Items.update(
      { quantity: quantity },
      {
        where: {
          id: id,
        },
      }
    );

    if (!updatedItem || updatedItem.length === 0) {
      return res.status(404).json("item not found");
    }
    res.status(200).json(updatedItem[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getItems = async (req, res) => {
  try {
    const getItems = await Items.findAll();

    if (!getItems || getItems.length === 0) {
      return res.status(404).json("item not found");
    }
    res.status(200).json(getItems);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  addItems,
  updateItems,
  getItems,
};
