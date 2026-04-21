const { Pool } = require("pg");

function createPool(dbConfig) {
  return new Pool(
    dbConfig.databaseUrl
      ? { connectionString: dbConfig.databaseUrl }
      : {
          host: dbConfig.host,
          port: Number(dbConfig.port || 5432),
          database: dbConfig.database,
          user: dbConfig.user,
          password: dbConfig.password,
        }
  );
}

async function initDb(pool) {
  // Создаём таблицы
  await pool.query(`
    CREATE TABLE IF NOT EXISTS categories (
      id SERIAL PRIMARY KEY,
      slug VARCHAR(32) UNIQUE NOT NULL,
      title VARCHAR(128) NOT NULL
    );
    CREATE TABLE IF NOT EXISTS products (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      description TEXT NOT NULL,
      price_rub INTEGER NOT NULL,
      category_id INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS consultations (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      phone VARCHAR(64) NOT NULL,
      car VARCHAR(255),
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS contact_messages (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL,
      message TEXT NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);

  // Добавляем внешний ключ если его нет
  await pool.query(`
    ALTER TABLE products
      ADD CONSTRAINT products_category_id_fk
      FOREIGN KEY (category_id) REFERENCES categories(id)
      ON UPDATE CASCADE ON DELETE RESTRICT;
  `).catch(() => {});

  // Вставляем категории (если их ещё нет)
  await pool.query(
    `INSERT INTO categories (slug, title) VALUES
     ($1, $2), ($3, $4), ($5, $6)
     ON CONFLICT (slug) DO NOTHING`,
    ["headunit", "Магнитолы", "speaker", "Акустика", "amp", "Усилители"]
  );

  // Проверяем, есть ли товары
  const { rows: productRows } = await pool.query("SELECT COUNT(*)::int AS c FROM products");
  if (productRows[0].c === 0) {
    // Если товаров нет, добавляем тестовые данные
    await pool.query(
      `INSERT INTO products (name, description, price_rub, category_id) VALUES
       ($1, $2, $3, (SELECT id FROM categories WHERE slug = $4)),
       ($5, $6, $7, (SELECT id FROM categories WHERE slug = $8)),
       ($9, $10, $11, (SELECT id FROM categories WHERE slug = $12)),
       ($13, $14, $15, (SELECT id FROM categories WHERE slug = $16))`,
      [
        "Pioneer AVH-Z7200",
        "Мультимедийная магнитола с поддержкой Apple CarPlay и Android Auto.",
        32900,
        "headunit",
        "Hertz DSK 165.3",
        "Комплект компонентной акустики 16,5 см с чистым и детальным звучанием.",
        11500,
        "speaker",
        "Alpine MRV-V500",
        "Пятиканальный усилитель мощности для комплексных аудиосистем.",
        24900,
        "amp",
        "JBL Stage A3001",
        "Сабвуферный динамик с мощным и глубоким басом.",
        9900,
        "speaker",
      ]
    );
  }
}

module.exports = { createPool, initDb };
