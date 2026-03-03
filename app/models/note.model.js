import mongoose from 'mongoose'

// Q2 (Collections - 0.5 Grade): Notes collection with title, content, userId, createdAt, updatedAt fields
// Q3 (Custom Validator - 0.5 Grade): Add a custom validator to the "title" field that ensures the title is not entirely uppercase
const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      validate: {
        validator: function (value) {
          // Ensure the title is not entirely uppercase
          // e.g. "FIRST NOTE" => invalid, "First Note" => valid
          return value !== value.toUpperCase()
        },
        message:
          'Title cannot be entirely uppercase. e.g. "FIRST NOTE" is not allowed, use "First Note" instead.',
      },
    },
    content: {
      type: String,
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true, // createdAt and updatedAt
  },
)

const Note = mongoose.model('Note', noteSchema)

export default Note
