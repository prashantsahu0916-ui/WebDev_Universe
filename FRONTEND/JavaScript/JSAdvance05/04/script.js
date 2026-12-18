// qutions 01
// function afterDelay(time , cb){
//     setTimeout(function(){
//         cb();
//     }, time);
// }

// afterDelay(3000, function(){
//     console.log("callback excuted");
// });

// q2

// function getUser(username, cb){
//     console.log("getting user details....")
//     setTimeout(()=>{
//         cb({id: 1 , username: "harsh"});
//     }, 1000);
// }

// function getUserPosts(id , cb){
//      console.log("getting user posts....");
//     setTimeout(()=>{
//         cb(["Hello", "ggodday", "fuck"]);
//     }, 2000);
// }

// getUser("harsh" , function(data){
//     getUserPosts(data.id, function(allposts){
//         console.log(data.username, allposts);
//     });
// });

// q3

// function instagramSEDataLaao(username, cb) {
//   setTimeout(() => {
//     cb({ uniqenum: 1223, username: "harsh" });
//   }, 3000);
// }

// function metaPeGaoImageLao(uniqenum, cb) {
//   setTimeout(() => {
//     cb(["img", "img2"]);
//   }, 4000);
// }

// instagramSEDataLaao("harsh", function (data) {
//   metaPeGaoImageLao(data.uniqenum, function (images) {
//     console.log(images);
//   });
// });

//q4

function loginUser(username, cb) {
  console.log("logging user...");
  setTimeout(() => {
    cb({ id: 1212, username: "harsh" });
  }, 1000);
}

function fetchPermission(id, cb) {
  console.log("fetching permissions...");
  setTimeout(() => {
    cb(["read", "write"]);
  }, 2000);
}

function loadDashboard(permissions, cb) {
  console.log("loading dashboard...");
  setTimeout(() => {
    cb();
  }, 2000);
}

loginUser("prashant", function (userdata) {
  fetchPermission(userdata.id, function (permissions) {
    loadDashboard(permissions, function () {
      console.log("Permission Loaded 👍👍");
    });
  });
});