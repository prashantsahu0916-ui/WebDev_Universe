// const prm = new Promise((resolve , reject)=>{
//     setTimeout(()=>{
//        resolve();
//     },3000)
// })
// // resolve me chalega
// prm
// .then(function(){
//     console.log("hehehe");
// })
// // reject me chalta hai 
// .catch(function(){
//   console.log("land");
// })



// // fetch -- data fetch but not redable -> json --> data readable 
// fetch("https://randomuser.me/api/")
// .then((raw)=> raw.json())
// .then((data)=>{
//     console.log(data.results[0].name.first);
// })
// .catch((err)=>{
//     console.log(err);
// });



//async await
// await sirf promise ke aage lagata hai 
//  await ko function ke andar likhte hai or esa karte hai to parent function me async lagana compulsory hai 
