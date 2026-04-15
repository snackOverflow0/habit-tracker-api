import {
  getLogByDateQuery,
  createLogQuery,
  getLogsQuery
} from "../queries/habitLog.query.js"

export const completeHabit = async (req, res) => {
  const habit_id = req.params.id
  const date = new Date().toISOString().slice(0, 10)

  const exists = await getLogByDateQuery(habit_id, date)

  if(exists)
    return res.json({ message: "Already completed today" })

  const log = await createLogQuery(habit_id, date)

  res.json(log)

}

export const getLogs = async (req, res) => {
  const logs = await getLogsQuery(req.params.id);
  res.json(logs);
};