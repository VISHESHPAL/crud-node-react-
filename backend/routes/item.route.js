import express from 'express';
import { createItem, getItem, getItemOne, updateItem, deleteItem  } from '../controllers/item.controller.js';

const itemRouter =  express.Router();


itemRouter.post("/create" , createItem)

itemRouter.get("/all" , getItem)
itemRouter.get("/:id" , getItemOne)
itemRouter.put("/:id" , updateItem)
itemRouter.delete("/:id" , deleteItem)

export default  itemRouter;