const { sanitizeQueryCode, sanitizeText } = require("../lib/sanitize");
const { isBasicEmail } = require("../lib/validate");

function createContactController({ contactMessageModel }) {
  function form(req, res) {
    res.render("contacts", {
      title: "Связаться — MusicCar",
      active: "contacts",
      css: "contacts.css",
      messageOk: sanitizeQueryCode(req.query.sent, ["ok"]) === "ok",
      messageError: sanitizeQueryCode(req.query.sent, ["err"]) === "err",
    });
  }

  async function submit(req, res, next) {
    try {
      const name = sanitizeText(req.body.name, 255);
      const email = sanitizeText(req.body.email, 255);
      const message = sanitizeText(req.body.message, 2000);

      if (!name || !isBasicEmail(email) || !message) {
        return res.redirect("/contacts?sent=err");
      }

      await contactMessageModel.create({ name, email, message });
      res.redirect("/contacts?sent=ok");
    } catch (e) {
      next(e);
    }
  }

  return { form, submit };
}

module.exports = { createContactController };
