const path = require("path");
const express = require("express");
const { getConfig } = require("./config");
const { createLogger } = require("./infrastructure/logger");
const { createPool, initDb } = require("./infrastructure/db");
const { securityHeaders } = require("./middlewares/securityHeaders");
const { createProductModel } = require("./models/product");
const { createConsultationModel } = require("./models/consultation");
const { createContactMessageModel } = require("./models/contactMessage");
const { createHomeController } = require("./controllers/homeController");
const { createCatalogController } = require("./controllers/catalogController");
const { createPageController } = require("./controllers/pageController");
const { createContactController } = require("./controllers/contactController");
const { createConsultationController } = require("./controllers/consultationController");

const config = getConfig();
const logger = createLogger();
const db = createPool(config.db);

const productModel = createProductModel({ db });
const consultationModel = createConsultationModel({ db });
const contactMessageModel = createContactMessageModel({ db });

const homeController = createHomeController();
const catalogController = createCatalogController({ productModel });
const pageController = createPageController();
const contactController = createContactController({ contactMessageModel });
const consultationController = createConsultationController({ consultationModel });

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(securityHeaders);
app.use(express.urlencoded({ extended: false }));
app.use("/css", express.static(path.join(__dirname, "public", "css")));
app.use("/js", express.static(path.join(__dirname, "public", "js")));
app.use("/images", express.static(path.join(__dirname, "public", "images")));

app.get("/", homeController.index);
app.post("/consultations", consultationController.submit);

app.get("/catalog", catalogController.index);

app.get("/crud", catalogController.adminList);
app.post("/crud", catalogController.create);
app.post("/crud/:id/update", catalogController.update);
app.post("/crud/:id/delete", catalogController.remove);

app.get("/about", pageController.about);
app.get("/contacts", contactController.form);
app.post("/contacts", contactController.submit);

app.use((err, req, res, next) => {
  logger.error(err);
  res.status(500).send("Ошибка сервера");
});

initDb(db)
  .then(() => {
    app.listen(config.app.port, () => {
      logger.info(`http://localhost:${config.app.port}`);
    });
  })
  .catch((e) => {
    logger.error(e);
    process.exit(1);
  });
