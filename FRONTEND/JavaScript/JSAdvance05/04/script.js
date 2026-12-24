// Mentor Notes: Callback practice Q1-Q4 (login chain active)
// Hinglish: Q1-Q3 commented practice hai; sirf Q4 (loginUser chain) active chalta hai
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

// Hinglish: Q4 step1 - login, 1 sec baad user object callback ko
function loginUser(username, cb) {
  console.log("logging user...");
  setTimeout(() => {
    cb({ id: 1212, username: "harsh" });
  }, 1000);
}

// Hinglish: Q4 step2 - user id se permissions, 2 sec baad
function fetchPermission(id, cb) {
  console.log("fetching permissions...");
  setTimeout(() => {
    cb(["read", "write"]);
  }, 2000);
}

// Hinglish: Q4 step3 - permissions se dashboard load, 2 sec baad callback
function loadDashboard(permissions, cb) {
  console.log("loading dashboard...");
  setTimeout(() => {
    cb();
  }, 2000);
}

// Hinglish: teeno steps nested callbacks me sequential chalte hain: kul ~5 sec, phir Permission Loaded
loginUser("prashant", function (userdata) {
  fetchPermission(userdata.id, function (permissions) {
    loadDashboard(permissions, function () {
      console.log("Permission Loaded 👍👍");
    });
  });
});

/*
  ================= Important Concepts =================
  - Har step pichhle step ke result par depend hai, isliye nesting zaroori hua - yahi callback hell ka real example hai.
  - Commented Q1-Q3 same pattern ke chhote versions hain: delay callback, user->posts, Instagram data->images.
  - Isi chain ko Promise/async-await me likhne se flat, readable code banta hai aur ek hi catch se error handle hota hai.
  ================= Interview Questions =================
  Q1. How would you convert this login chain to async/await?
  A1. Make each step return a Promise, then: const user = await loginUser(); const perms = await fetchPermission(user.id); await loadDashboard(perms); inside try/catch.
  Q2. What is inversion of control in callbacks?
  A2. You hand your function to other code and trust it to call it correctly once; Promises fix this by giving you an object to subscribe to.
  Q3. Total time of this chain and why?
  A3. About 5 seconds, because 1s + 2s + 2s run sequentially as each step waits for the previous callback.
*/
