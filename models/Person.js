import mongoose from "mongoose";

const { Schema, model } = mongoose;

// Schéma Person
const personSchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  age: Number,
  favoriteFoods: [String], // typé [String] pour que Mongoose détecte
  // automatiquement les modifications via push() sans markModified()
});

const Person = model("Person", personSchema);

export default Person;
