const { sanitizeQueryCode } = require("../lib/sanitize");

function createHomeController() {
  function index(req, res) {
    const consultationState = sanitizeQueryCode(req.query.consultation, ["ok", "err"]);

    res.render("index", {
      title: "MusicCar — Автозвук",
      active: "home",
      css: "index.css",
      consultationOk: consultationState === "ok",
      consultationError: consultationState === "err",
    });
  }

  return { index };
}

module.exports = { createHomeController };
