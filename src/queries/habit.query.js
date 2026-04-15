import { pool } from "../db.js"

export const createHabitQuery = async (title, description, user_id) => {
  const result = await pool.query(
    `INSERT INTO habits (title, description, user_id)
     VALUES ($1, $2, $3)
     RETURNING *`,
     [title, description, user_id]
  )
  return result.rows[0]
}

export const getHabitsQuery = async (user_id) => {
  const result = await pool.query(
    `SELECT * FROM habits WHERE user_id = $1`,
    [user_id]
  )
  return result.rows
}

export const deleteHabitQuery = async (id, user_id) => {
  await pool.query(
    `DELETE FROM habits WHERE id = $1 AND user_id = $2`,
    [id, user_id]
  )
}