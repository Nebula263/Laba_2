function createContactMessageModel({ db }) {
  async function create({ name, email, message }) {
    await db.query(
      "INSERT INTO contact_messages (name, email, message) VALUES ($1, $2, $3)",
      [name, email, message]
    );
  }

  return { create };
}

module.exports = { createContactMessageModel };
