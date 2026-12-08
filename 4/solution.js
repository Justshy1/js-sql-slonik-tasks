import { createPool, sql } from "slonik";
import { databaseUrl } from "./database.js";

export default async (user, roomNumber, price) => {
  // BEGIN (write your solution here)
  const pool = await createPool(databaseUrl);

  try {
    await pool.transaction(async (connection) => {
      const { id: userId } = await connection.one(sql.unsafe`
        INSERT INTO users (username, phone)
        VALUES (${user.username}, ${user.phone})
        RETURNING id
      `);

      const { id: roomId } = await connection.one(sql.unsafe`
        UPDATE rooms
        SET status = 'reserved'
        WHERE room_number = ${roomNumber} AND status = 'free'
        RETURNING id
      `);

      await connection.query(sql.unsafe`
        INSERT INTO orders (user_id, room_id, price)
        VALUES (${userId}, ${roomId}, ${price})
      `);
    });
  } finally {
    await pool.end();
  }
  // END
};