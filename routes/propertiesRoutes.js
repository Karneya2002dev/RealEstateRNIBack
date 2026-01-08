import express from "express";
import {
  getAllProperties,
  getPropertyById
} from "../controllers/propertiesController.js";

const router = express.Router();

router.get("/", getAllProperties);
router.get("/:id", getPropertyById);

export default router;
