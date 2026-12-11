import { findNote } from '../../utils/notes'

export default defineEventHandler((event) => {
  const note = findNote(getRouterParam(event, 'slug'))
  if (!note) throw createError({ statusCode: 404, statusMessage: 'Note not found' })
  return note
})
