const { Schema, default: mongoose } = require("mongoose");

const PostSchema = new Schema(
  {
    subject: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    image: {
      type: String,
    },
    categories: {
      type: [String],
      required: true,
    },
    tags: {
      type: [String],
      required: true,
    },
    category: String,
  },
  { timestamps: true }
);

const PostModel = mongoose.model("posts", PostSchema);

module.exports = PostModel;
