const mongoose = require('mongoose');

mongoose.connect('mongodb+srv://raja:raja@cluster0.smpz3kd.mongodb.net/')
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('Could not connect to MongoDB:', err));


let PersonModel = require('./person')
let person = new PersonModel({
  name: 'Maher',
  age: 30,
  favoriteFoods: ['burritos', 'Coscous']
})
/* Create and Save a Record of a Model: */
// person.save()
//    .then(doc => {
//      console.log(doc)
//    })
//    .catch(err => {
//      console.error(err)
//    })

/* Create Many Records with model.create() */ 
// PersonModel.create({
//   name: 'Fedia',
//   age: 30,
// }, {
//   name: 'Ali',
//   age: 20,
// }, {
//   name: 'Samia',
//   age: 25,
// }, {
//   name: 'Mohamed',
//   age: 30,
// },{
//   name: 'Sami',
//   age: 45,
//   favoriteFoods: ['Pizza', 'Coscous']
// })
//    .then(doc => {
//      console.log(doc)
//    })
//    .catch(err => {
//      console.error(err)
//    })


// const data = PersonModel.find().then(doc => {
//      console.log(doc)
//    });

/* Find all the people having a given name */
// const data = PersonModel.find({name: 'Fedia'}).then(doc => {
//      console.log(doc)
//    });

/* Return a Single Matching Document from Database */ 
// const data = PersonModel.findOne({name: 'Fedia'}).then(doc => {
//      console.log(doc)
//    });

/* Search Your Database By _id */
// const data = PersonModel.findById('68a3bf84ef75494d4bb718a7').then(doc => {
//      console.log(doc)
//    });

/* Perform Classic Updates by Running Find, Edit, then Save */

// const data = PersonModel.findById('68a3bf84ef75494d4bb718a7').then(doc => {
//      console.log(doc)
//      doc.favoriteFoods.push('hamburger');
//      doc.save()
//         .then(doc => {
//             console.log('saved', doc)
//         })
//         .catch(err => {
//             console.error(err)
//         })
//    });

/* Perform New Updates on a Document Using model.findOneAndUpdate() */ 
// const data = PersonModel.findOneAndUpdate({name: 'Fedia'}, {age: 20},  { new: true } ).then(doc => {
//      console.log(doc)
//    });

/* Delete One Document Using model.findByIdAndRemove */
// const data = PersonModel.findOneAndDelete('68a3bf84ef75494d4bb718a4').then(doc => {
//      console.log(doc)
//    });

/* Delete Many Documents with model.remove() */ 
// const data = PersonModel.deleteMany({name: 'Mary'}).then(doc => {
//      console.log(doc)
//    });

/* Chain Search Query Helpers to Narrow Search Results */
const data = PersonModel.find({ favoriteFoods: 'burritos' })
         .limit(2)              
         .sort({name: 1})     
         .select({name: true, favoriteFoods: true}) 
         .exec()                   
         .then(docs => {
            console.log('result', docs)
          })
         .catch(err => {
            console.error(err)
          })

          





