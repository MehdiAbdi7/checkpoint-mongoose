import express from "express";
import {
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople,
  queryChain,
} from "../controllers/personController.js";

const router = express.Router();

// Routes statiques déclarées AVANT les routes dynamiques (:id, :name)
// pour éviter qu'Express ne les interprète comme des paramètres
router.post("/", createAndSavePerson);
router.post("/bulk", createManyPeople);
router.get("/burritos", queryChain);
router.get("/search/:name", findPeopleByName);
router.get("/food/:food", findOneByFood);
router.patch("/add-hamburger/:id", findEditThenSave);
router.patch("/reset-age/:name", findAndUpdate);
router.delete("/mary", removeManyPeople);
router.get("/:id", findPersonById);
router.delete("/:id", removeById);

export default router;
