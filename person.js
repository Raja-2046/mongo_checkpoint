let mongoose = require('mongoose')
let personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },
  age: {
    type: Number,
    required: true,
  },
  favoriteFoods: {
    type: [String],
    default: []
  }
})
module.exports = mongoose.model('persons', personSchema)