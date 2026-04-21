function createPageController() {
  function about(req, res) {
    res.render("about", {
      title: "О компании — MusicCar",
      active: "about",
      css: "about.css",
    });
  }

  return { about };
}

module.exports = { createPageController };
