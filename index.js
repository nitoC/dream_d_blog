const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const postMock = require("./mockData/posts.json").posts;
const postModel = require("./model/postModel");
dotenv.config();

const app = express();
app.use(express.static("./public"));
app.set("view engine", "pug");
app.set("views", "./views");

const conn_uri = process.env.CONN_URI;

mongoose
  .connect(conn_uri)
  .then(() => console.log("db connected"))
  .catch((err) =>
    console.log("oops! an error occured while connecting to db", err)
  );

app.get("/", async (req, res) => {
  // console.log(data, "res");
  // console.log("post has been created");
  const posts = await postModel.find();
  console.log(posts);

  res.render("pages/home", {
    posts,
    title: posts[0].subject,
    // image: "/images/luxury.jpg",
    // link: { ref: "/post/1", text: "see more" },
    // description:
    //   "lorem ipsum dolor nehem apse  lorem ipsum dolor nehem apse lorem ipsum dolor nehem apse",
    image: posts[0].image,
    link: { ref: posts[0].id, text: "Read More" },
    description: posts[0].content,
  });
});
app.get("/about", (req, res) => {
  res.render("pages/about", {
    posts,
    title: "About",

    //   "lorem ipsum dolor nehem apse  lorem ipsum dolor nehem apse lorem ipsum dolor nehem apse",
    image: posts[0].image,
    // link: { ref: posts[0].id, text: "Read More" },
    // description: posts[0].content,
  });
});

app.get("/post/:id", async (req, res) => {
  const { id } = req.params;
  const post = await postModel.findById(id);
  res.render("pages/post", {
    title: post.subject,
    image: post.image,
    details: post.content,
  });
});
const port = process.env.PORT;

app.listen(port, console.log(`listening to port ${port}`));
