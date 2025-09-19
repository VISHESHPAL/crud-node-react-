import Item from "../models/item.model.js";

export const createItem = async (req, res) => {
  try {
    const { name, price } = req.body;

    if (!name || !price) {
      return res.status(401).json({
        success: false,
        message: "All Fields are required",
      });
    }

    const item = await Item.create({
      name,
      price,
    });

    return res.status(201).json({
      success: true,
      message: "Item Created Successfully  !",
      item,
    });
  } catch (error) {
    console.log(error);
    return res.status(401).json({
      success: false,
      message: "Error at the creating of the items ",
    });
  }
};

export const getItem = async (req, res) => {
  try {
    const items = await Item.find();

    if (items.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No Items is  Found ! ",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Items Fetched Successfully !",
      items,
    });
  } catch (error) {
    console.log(error);
    return res.status(401).json({
      success: false,
      message: "Error at the getting  of the items ",
    });
  }
};

export const getItemOne = async (req, res) => {
  try {
    const singleItem = await Item.findById(req.params.id);

    if (!singleItem) {
      return res.status(404).json({
        success: false,
        message: "No Itme is found  !",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Item is Found ! ",
      singleItem,
    });
  } catch (error) {
    console.log(error);
    return res.status(401).json({
      success: false,
      message: "Error at the getting Single  of the items ",
    });
  }
};

export const updateItem = async (req, res) => {
  try {
    const updateItem = await Item.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!updateItem) {
      return res.status(404).json({
        success: false,
        message: "Item Not Found ! ",
      });
    }

    return res.status(201).json({
      success: true,
      message: "Blog Updated Sucessfullly ! ",
      updateItem,
    });
  } catch (error) {
    console.log(error);
    return res.status(401).json({
      success: false,
      message: "Error at the updationg item ",
    });
  }
};

export const deleteItem = async (req, res) => {
  try {
    const deleteItem = await Item.findByIdAndDelete(req.params.id);

    if (!deleteItem) {
      return res.status(404).json({
        success: false,
        message: "Item Not Found !",
      });
    }

    return res.status(202).json({
      success: true,
      message: "Item Deleted Successfullly! ",
    });
  } catch (error) {
    console.log(error);
    return res.status(401).json({
      success: false,
      message: "Error at the deleting the item ",
    });
  }
};
