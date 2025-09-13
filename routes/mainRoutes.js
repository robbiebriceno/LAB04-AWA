const express = require("express");
const router = express.Router();
const mainController = require("../controllers/mainController");
const moviesController = require("../controllers/moviesController");


// Definir rutas y asociarlas con controladores
router.get("/", mainController.home);
router.get("/about", mainController.about);
router.get("/contact", mainController.contact);
router.post("/contact", mainController.saveContact);
router.get("/admin", mainController.admin);


router.get("/movies", moviesController.list);
router.post("/movies", moviesController.save);


module.exports = router;
