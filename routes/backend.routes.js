import express from "express";
import {
  createBackendEntry,
  getAllBackendEntries, getBackendEntryById , updateBackendEntryById, toggleBackend, deleteBackendEntryById
} from "../controllers/backend.controller.js";

const route = express.Router();

//Create 
route.post('/add',  createBackendEntry);

//Get

route.get("/backends", getAllBackendEntries);


//Get backend by ID
route.get("/backends/:id", getBackendEntryById);
//Update backend by ID
route.put("/backends/:id", updateBackendEntryById);

//Toggle backend status by ID
route.patch("/backends/:id/toggle", toggleBackend);


//Delete
route.delete("/backends/:id", deleteBackendEntryById);

export default route;