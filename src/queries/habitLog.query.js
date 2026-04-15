import { pool } from "../db.js"

export const getLogByDateQuery = async (habit_id, date) => {
  const result = await pool.query(
    `SELECT * FROM habit_logs WHERE habit_id = $1 AND date = $2`,
    [habit_id, date]
  )
  return result.rows[0]
}

export const createLogQuery = async (habit_id, date) => {
  const result = await pool.query(
    `INSERT INTO habit_logs (habit_id, date)
     VALUES ($1, $2)
     RETURNING *`,
     [habit_id, date]
  )
  return result.rows[0]
}

export const getLogsQuery = async (habit_id) => {
  const result = await pool.query(
    `SELECT * FROM habit_logs WHERE habit_id = $1`,
    [habit_id]
  )
  return result.rows
}