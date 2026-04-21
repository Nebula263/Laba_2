const { sanitizeText, sanitizeQueryCode } = require("../lib/sanitize");
const { isPositiveInt, isNonNegativeInt } = require("../lib/validate");

function createCatalogController({ productModel }) {
  async function index(req, res, next) {
    try {
      const products = await productModel.findAll();
      res.render("catalog", {
        title: "Каталог — MusicCar",
        active: "catalog",
        css: "catalog.css",
        products,
      });
    } catch (e) {
      next(e);
    }
  }

  async function adminList(req, res, next) {
    try {
      const [products, categories] = await Promise.all([
        productModel.findAll(),
        productModel.findAllCategories(),
      ]);

      res.render("admin-products", {
        title: "CRUD товаров — MusicCar",
        active: "admin-products",
        css: "contacts.css",
        products,
        categories,
        ok: sanitizeQueryCode(req.query.ok, ["create", "update", "delete"]),
        err: sanitizeQueryCode(req.query.err, ["create", "update", "delete"]),
      });
    } catch (e) {
      next(e);
    }
  }

  async function create(req, res, next) {
    try {
      const name = sanitizeText(req.body.name, 255);
      const description = sanitizeText(req.body.description, 1000);
      const priceRub = Number(req.body.price_rub);
      const categoryId = Number(req.body.category_id);

      console.log("CREATE request:", { name, description, priceRub, categoryId });

      if (
        !name ||
        !description ||
        !isNonNegativeInt(priceRub) ||
        !isPositiveInt(categoryId)
      ) {
        console.log("Validation failed!");
        const params = new URLSearchParams();
        params.set("err", "create");
        return res.redirect(`/crud?${params.toString()}`);
      }

      await productModel.create({ name, description, priceRub, categoryId });
      console.log("Product created successfully!");
      const params = new URLSearchParams();
      params.set("ok", "create");
      res.redirect(`/crud?${params.toString()}`);
    } catch (e) {
      console.error("Create error:", e);
      next(e);
    }
  }

  async function update(req, res, next) {
    try {
      const id = Number(req.params.id);
      const name = sanitizeText(req.body.name, 255);
      const description = sanitizeText(req.body.description, 1000);
      const priceRub = Number(req.body.price_rub);
      const categoryId = Number(req.body.category_id);
      const params = new URLSearchParams();

      if (
        !isPositiveInt(id) ||
        !name ||
        !description ||
        !isNonNegativeInt(priceRub) ||
        !isPositiveInt(categoryId)
      ) {
        params.set("err", "update");
        return res.redirect(`/crud?${params.toString()}`);
      }

      await productModel.updateById(id, { name, description, priceRub, categoryId });
      params.set("ok", "update");
      res.redirect(`/crud?${params.toString()}`);
    } catch (e) {
      next(e);
    }
  }

  async function remove(req, res, next) {
    try {
      const id = Number(req.params.id);
      const params = new URLSearchParams();
      if (!isPositiveInt(id)) {
        params.set("err", "delete");
        return res.redirect(`/crud?${params.toString()}`);
      }

      await productModel.deleteById(id);
      params.set("ok", "delete");
      res.redirect(`/crud?${params.toString()}`);
    } catch (e) {
      next(e);
    }
  }

  return { index, adminList, create, update, remove };
}

module.exports = { createCatalogController };
