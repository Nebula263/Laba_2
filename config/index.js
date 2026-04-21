function requireString(value, fallback) {
  if (typeof value === "string" && value.trim()) return value.trim();
  return fallback;
}

function getConfig() {
  const port = Number(process.env.PORT || 3000);

  return {
    app: {
      port: Number.isInteger(port) && port > 0 ? port : 3000,
      env: requireString(process.env.NODE_ENV, "development"),
    },
    db: {
      databaseUrl: requireString(process.env.DATABASE_URL, ""),
      host: requireString(process.env.PGHOST, "localhost"),
      port: Number(process.env.PGPORT || 5432),
      database: requireString(process.env.PGDATABASE, "musiccar"),
      user: requireString(process.env.PGUSER, "postgres"),
      password: requireString(process.env.PGPASSWORD, "postgres"),
    },
  };
}

module.exports = { getConfig };
