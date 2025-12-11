import e, { Router } from "express";
import * as categoryController from "../controllers/CategoryController.js";

const routes = Router();

routes.get("/:id", categoryController.getCategoryById);
routes.post("/", categoryController.createCategory);
routes.put("/:id", categoryController.addCategoryLogo);
routes.get("/", categoryController.findAllCategories);

export default routes;