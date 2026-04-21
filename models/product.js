function createProductModel({ db }) {
  async function findAll() {
    const { rows } = await db.query(
      `SELECT p.id, p.name, p.description, p.price_rub,
              c.id AS category_id, c.slug AS category, c.title AS category_title
       FROM products p
       JOIN categories c ON c.id = p.category_id
       ORDER BY p.id`
    );
    return rows;
  }

  async function findAllCategories() {
    const { rows } = await db.query(
      "SELECT id, slug, title FROM categories ORDER BY id"
    );
    return rows;
  }

  async function create({ name, description, priceRub, categoryId }) {
    await db.query(
      `INSERT INTO products (name, description, price_rub, category_id)
       VALUES ($1, $2, $3, $4)`,
      [name, description, priceRub, categoryId]
    );
  }

  async function updateById(id, { name, description, priceRub, categoryId }) {
    await db.query(
      `UPDATE products
       SET name = $1, description = $2, price_rub = $3, category_id = $4
       WHERE id = $5`,
      [name, description, priceRub, categoryId, id]
    );
  }

  async function deleteById(id) {
    await db.query("DELETE FROM products WHERE id = $1", [id]);
  }

  return {
    findAll,
    findAllCategories,
    create,
    updateById,
    deleteById,
  };
}

module.exports = { createProductModel };
