import {
  createHabitQuery,
  getHabitsQuery,
  deleteHabitQuery
} from "../queries/habit.query.js"

export const createHabit = async (req, res) => {
  const { title, description } = req.body

  const habit = await createHabitQuery(
    title,
    description,
    req.user.id
  )

  res.json(habit)
}

export const getHabits = async (req, res) => {
  const habits = await getHabitsQuery(req.user.id)
  res.json(habits)
}

export const deleteHabit = async (req, res) => {
  await deleteHabitQuery(req.params.id, req.user.id)
  res.json({ message: "Deleted" })
}