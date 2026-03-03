import { Router } from 'express'
import auth from '../../middleware/auth.js'
import * as noteService from './notes.services.js'

const router = Router()

// Q-B1 (0.5 Grade): Create a Single Note. Get userId from token not body
router.post('/', auth, noteService.createNote)

// Q-B4 (0.5 Grade): Updates the title of all notes created by a logged-in user. Get new Title from body. Get userId from token
router.patch('/all', auth, noteService.updateAllNotesTitles)

// Q-B6 (0.5 Grade): Retrieve a paginated list of notes for the logged-in user, sorted by "createdAt" in descending order. Get page and limit from query
router.get('/paginate-sort', auth, noteService.paginateAndSortNotes)

// Q-B8 (0.5 Grade): Get a note for logged-in user by its content. Get userId from token
router.get('/note-by-content', auth, noteService.getNoteByContent)

// Q-B9 (0.5 Grade): Retrieves all notes for the logged-in user with user information, selecting only "title, userId, createdAt" from note and "email" from user
router.get('/note-with-user', auth, noteService.getNotesWithUser)

// Q-B10 (1 Grade): Using aggregation, retrieves all notes for the logged-in user with user information (name and email) and allow searching notes by the title
router.get('/aggregate', auth, noteService.aggregateNotesWithUser)

// Q-B3 (0.5 Grade): Replace the entire note document with the new data provided in request body. Only the owner can do this
router.put('/replace/:noteId', auth, noteService.replaceNote)

// Q-B2 (0.5 Grade): Update a single Note by its id and return the updated note. Only the owner can do this
router.patch('/:noteId', auth, noteService.updateNote)

// Q-B5 (0.5 Grade): Delete a single Note by its id and return the deleted note. Only the owner can do this
router.delete('/:noteId', auth, noteService.deleteNote)

// Q-B11 (0.5 Grade): Delete all notes for the logged-in user. Get userId from token
router.delete('/', auth, noteService.deleteAllNotes)

// Q-B7 (0.5 Grade): Get a note by its id. Only the owner can do this. Get userId from token
router.get('/:id', auth, noteService.getNoteById)

export default router
