function profileLekarAao(username, cb) {
    console.log("fetching profile data");
  setTimeout(() => {
    cb({ _id: 1121, username, age: 26, email: "huga@gmail.com" });
  }, 2000);
}
function saarePostLekarAao(id, cb) {
     console.log("fetching all posts");
  setTimeout(() => {
    cb({ _id: id, posts: ["hey", "hello", "goodMorning"] });
  }, 3000);
}
//callback hell
profileLekarAao("harsh", function (data) {
  console.log(data);
  saarePostLekarAao(data._id, function (posts) {
    console.log(posts);
  });
});
