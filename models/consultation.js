function createConsultationModel({ db }) {
  async function create({ name, phone, car }) {
    await db.query(
      "INSERT INTO consultations (name, phone, car) VALUES ($1, $2, $3)",
      [name, phone, car || null]
    );
  }

  return { create };
}

module.exports = { createConsultationModel };
