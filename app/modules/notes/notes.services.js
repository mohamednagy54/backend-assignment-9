import mongoose from 'mongoose'
import Note from '../../models/note.model.js'

// Q-B1 (0.5 Grade): Create a Single Note. Get userId from token not body
export const createNote = async (req, res) => {
  try {
    const { userId } = req // from auth middleware
    const { title, content } = req.body

    const note = await Note.create({ title, content, userId })

    res.status(201).json({ message: 'Note created successfully', note })
  } catch (error) {
    res
      .status(500)
      .json({ message: 'Error creating note', error: error.message })
  }
}

// Q-B2 (0.5 Grade): Update a single Note by its id and return the updated note. Only the owner of the note can make this operation
export const updateNote = async (req, res) => {
  try {
    const { userId } = req // from auth middleware
    const { noteId } = req.params

    if (!mongoose.Types.ObjectId.isValid(noteId)) {
      return res.status(400).json({ message: 'Invalid Note ID format' })
    }

    // Find the note and check ownership
    const note = await Note.findById(noteId)
    if (!note) {
      return res.status(404).json({ message: 'Note not found' })
    }
    if (note.userId.toString() !== userId) {
      return res
        .status(403)
        .json({ message: 'You are not the owner of this note' })
    }

    const updatedNote = await Note.findByIdAndUpdate(noteId, req.body, {
      new: true,
    })

    res
      .status(200)
      .json({ message: 'Note updated successfully', note: updatedNote })
  } catch (error) {
    res
      .status(500)
      .json({ message: 'Error updating note', error: error.message })
  }
}

// Q-B3 (0.5 Grade): Replace the entire note document with the new data provided in the request body. Only the owner can make this operation
export const replaceNote = async (req, res) => {
  try {
    const { userId } = req // from auth middleware
    const { noteId } = req.params

    if (!mongoose.Types.ObjectId.isValid(noteId)) {
      return res.status(400).json({ message: 'Invalid Note ID format' })
    }

    // Find the note and check ownership
    const note = await Note.findById(noteId)
    if (!note) {
      return res.status(404).json({ message: 'Note not found' })
    }
    if (note.userId.toString() !== userId) {
      return res
        .status(403)
        .json({ message: 'You are not the owner of this note' })
    }

    // Replace the entire note document with new data, keeping the userId from token
    const replacedNote = await Note.findOneAndReplace(
      { _id: noteId },
      { ...req.body, userId },
      { new: true },
    )

    res
      .status(200)
      .json({ message: 'Note replaced successfully', note: replacedNote })
  } catch (error) {
    res
      .status(500)
      .json({ message: 'Error replacing note', error: error.message })
  }
}

// Q-B4 (0.5 Grade): Updates the title of all notes created by a logged-in user. Get the new Title from the body
export const updateAllNotesTitles = async (req, res) => {
  try {
    const { userId } = req // from auth middleware
    const { title } = req.body

    const result = await Note.updateMany({ userId }, { title })

    res
      .status(200)
      .json({ message: 'All notes titles updated successfully', result })
  } catch (error) {
    res
      .status(500)
      .json({ message: 'Error updating notes titles', error: error.message })
  }
}

// Q-B5 (0.5 Grade): Delete a single Note by its id and return the deleted note. Only the owner can make this operation
export const deleteNote = async (req, res) => {
  try {
    const { userId } = req // from auth middleware
    const { noteId } = req.params

    if (!mongoose.Types.ObjectId.isValid(noteId)) {
      return res.status(400).json({ message: 'Invalid Note ID format' })
    }

    // Find the note and check ownership
    const note = await Note.findById(noteId)
    if (!note) {
      return res.status(404).json({ message: 'Note not found' })
    }
    if (note.userId.toString() !== userId) {
      return res
        .status(403)
        .json({ message: 'You are not the owner of this note' })
    }

    const deletedNote = await Note.findByIdAndDelete(noteId)

    res
      .status(200)
      .json({ message: 'Note deleted successfully', note: deletedNote })
  } catch (error) {
    res
      .status(500)
      .json({ message: 'Error deleting note', error: error.message })
  }
}

// Q-B6 (0.5 Grade): Retrieve a paginated list of notes for the logged-in user, sorted by "createdAt" in descending order. Get page and limit from query parameters
export const paginateAndSortNotes = async (req, res) => {
  try {
    const { userId } = req // from auth middleware
    const { page = 1, limit = 10 } = req.query

    const pageNum = parseInt(page)
    const limitNum = parseInt(limit)
    const skip = (pageNum - 1) * limitNum

    const notes = await Note.find({ userId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum)

    const total = await Note.countDocuments({ userId })

    res.status(200).json({
      message: 'Notes fetched successfully',
      notes,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        totalPages: Math.ceil(total / limitNum),
      },
    })
  } catch (error) {
    res
      .status(500)
      .json({ message: 'Error fetching notes', error: error.message })
  }
}

// Q-B7 (0.5 Grade): Get a note by its id. Only the owner of the note can make this operation
export const getNoteById = async (req, res) => {
  try {
    const { userId } = req // from auth middleware
    const { id } = req.params

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid Note ID format' })
    }

    const note = await Note.findById(id)
    if (!note) {
      return res.status(404).json({ message: 'Note not found' })
    }
    if (note.userId.toString() !== userId) {
      return res
        .status(403)
        .json({ message: 'You are not the owner of this note' })
    }

    res.status(200).json({ message: 'Note fetched successfully', note })
  } catch (error) {
    res
      .status(500)
      .json({ message: 'Error fetching note', error: error.message })
  }
}

// Q-B8 (0.5 Grade): Get a note for logged-in user by its content
export const getNoteByContent = async (req, res) => {
  try {
    const { userId } = req // from auth middleware
    const { content } = req.query

    const note = await Note.findOne({
      userId,
      content: { $regex: content, $options: 'i' },
    })
    if (!note) {
      return res.status(404).json({ message: 'Note not found' })
    }

    res.status(200).json({ message: 'Note fetched successfully', note })
  } catch (error) {
    res
      .status(500)
      .json({ message: 'Error fetching note', error: error.message })
  }
}

// Q-B9 (0.5 Grade): Retrieves all notes for the logged-in user with user information, selecting only "title, userId, createdAt" from note and "email" from user
export const getNotesWithUser = async (req, res) => {
  try {
    const { userId } = req // from auth middleware

    const notes = await Note.find({ userId })
      .select('title userId createdAt')
      .populate('userId', 'email')

    res.status(200).json({ message: 'Notes fetched successfully', notes })
  } catch (error) {
    res
      .status(500)
      .json({ message: 'Error fetching notes', error: error.message })
  }
}

// Q-B10 (1 Grade): Using aggregation, retrieves all notes for the logged-in user with user information (name and email) and allow searching notes by the title
export const aggregateNotesWithUser = async (req, res) => {
  try {
    const { userId } = req // from auth middleware
    const { title } = req.query

    const matchStage = { userId: new mongoose.Types.ObjectId(userId) }

    // If title is provided, search by title using regex
    if (title) {
      matchStage.title = { $regex: title, $options: 'i' }
    }

    const notes = await Note.aggregate([
      { $match: matchStage },
      {
        $lookup: {
          from: 'users',
          localField: 'userId',
          foreignField: '_id',
          as: 'user',
        },
      },
      { $unwind: '$user' },
      {
        $project: {
          title: 1,
          content: 1,
          createdAt: 1,
          updatedAt: 1,
          'user.name': 1,
          'user.email': 1,
        },
      },
    ])

    res.status(200).json({ message: 'Notes fetched successfully', notes })
  } catch (error) {
    res
      .status(500)
      .json({ message: 'Error fetching notes', error: error.message })
  }
}

// Q-B11 (0.5 Grade): Delete all notes for the logged-in user
export const deleteAllNotes = async (req, res) => {
  try {
    const { userId } = req // from auth middleware

    const result = await Note.deleteMany({ userId })

    res.status(200).json({ message: 'All notes deleted successfully', result })
  } catch (error) {
    res
      .status(500)
      .json({ message: 'Error deleting notes', error: error.message })
  }
}
