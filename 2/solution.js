import { createPool, sql } from "slonik";
import { databaseUrl } from "./database.js";

// BEGIN (write your solution here)
export default async (articles) => {
  const pool = await createPool(databaseUrl);
  const ids = [];

  try {
    for (const article of articles) {
      const { id } = await pool.one(sql.unsafe`
        INSERT INTO articles (title, description)
        VALUES (${article.title}, ${article.description})
        RETURNING id
      `);
      ids.push(id);
    }

    return ids;
  } finally {
    await pool.end();
  }
};
// END