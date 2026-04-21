const { sanitizeText } = require("../lib/sanitize");

function createConsultationController({ consultationModel }) {
  async function submit(req, res, next) {
    try {
      const name = sanitizeText(req.body.name, 255);
      const phone = sanitizeText(req.body.phone, 64);
      const car = sanitizeText(req.body.car, 255);

      if (!name || !phone) {
        return res.redirect("/?consultation=err");
      }

      await consultationModel.create({ name, phone, car });
      res.redirect("/?consultation=ok");
    } catch (e) {
      next(e);
    }
  }

  return { submit };
}

module.exports = { createConsultationController };
