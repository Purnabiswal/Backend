//CREATE
use("crudDb")

// console.log(db);


db.createCollection("courses")

// db.courses.insertOne({
//     name:"Purna",
//     age:21,
//     assignments: 21,
//     projects:20
// })


// db.courses.insertMany([
//   {
//     name: "Purna",
//     age: 21,
//     assignments: 21,
//     projects: 20,
//   },
//   {
//     name: "Rahul",
//     age: 22,
//     assignments: 18,
//     projects: 12,
//   },
//   {
//     name: "Priya",
//     age: 20,
//     assignments: 25,
//     projects: 19,
//   },
//   {
//     name: "Amit",
//     age: 23,
//     assignments: 17,
//     projects: 15,
//   },
//   {
//     name: "Sneha",
//     age: 21,
//     assignments: 22,
//     projects: 18,
//   },
//   {
//     name: "Rohan",
//     age: 24,
//     assignments: 20,
//     projects: 16,
//   },
// ]);


//READ


// let a=db.courses.find({age:21})

// console.log(a.count());
// console.log(a.toArray());


// let b=db.courses.findOne({projects:19})
// console.log(b);








//UPDATE
db.courses.updateOne({ projects : 19}, {$set:{projects:10}});


db.courses.updateMany({ projects: 19 }, { $set: { projects: 10 } }); //Updates all with current project count 19
db.courses.updateMany({  }, { $set: { projects: 10 } }); 









//DELETE
// db.courses.deleteOne({ assignments: 21 });
db.courses.deleteMany({ assignments: 21 });