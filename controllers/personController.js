import Person from "../models/Person.js";

// 1. Créer et sauvegarder une personne
export const createAndSavePerson = async (req, res) => {
  try {
    const { name, age, favoriteFoods } = req.body;
    const person = new Person({ name, age, favoriteFoods });
    const savedPerson = await person.save();
    res.status(201).json(savedPerson);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// 2. Créer plusieurs personnes avec Model.create()
export const createManyPeople = async (req, res) => {
  try {
    const people = await Person.create(req.body);
    res.status(201).json(people);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// 3. Trouver toutes les personnes ayant un nom donné
export const findPeopleByName = async (req, res) => {
  try {
    const people = await Person.find({ name: req.params.name });
    res.status(200).json(people);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 4. Trouver une seule personne ayant un aliment favori donné
export const findOneByFood = async (req, res) => {
  try {
    const person = await Person.findOne({ favoriteFoods: req.params.food });
    res.status(200).json(person);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 5. Trouver une personne par son _id
export const findPersonById = async (req, res) => {
  try {
    const person = await Person.findById(req.params.id);
    if (!person) return res.status(404).json({ error: "Personne non trouvée" });
    res.status(200).json(person);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 6. Mise à jour classique : Find -> Edit -> Save
export const findEditThenSave = async (req, res) => {
  try {
    const person = await Person.findById(req.params.id);
    if (!person) return res.status(404).json({ error: "Personne non trouvée" });

    person.favoriteFoods.push("hamburger");
    const updatedPerson = await person.save();
    res.status(200).json(updatedPerson);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// 7. Mise à jour directe avec findOneAndUpdate()
export const findAndUpdate = async (req, res) => {
  try {
    const updatedPerson = await Person.findOneAndUpdate(
      { name: req.params.name },
      { age: 20 },
      { new: true }, // renvoie le document APRES modification
    );
    if (!updatedPerson)
      return res.status(404).json({ error: "Personne non trouvée" });
    res.status(200).json(updatedPerson);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// 8. Supprimer une personne par son _id
export const removeById = async (req, res) => {
  try {
    const removedPerson = await Person.findByIdAndDelete(req.params.id);
    if (!removedPerson)
      return res.status(404).json({ error: "Personne non trouvée" });
    res.status(200).json(removedPerson);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 9. Supprimer toutes les personnes nommées "Mary"
export const removeManyPeople = async (req, res) => {
  try {
    const result = await Person.deleteMany({ name: "Mary" });
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 10. Chaînage de requêtes
export const queryChain = async (req, res) => {
  try {
    const data = await Person.find({ favoriteFoods: "burritos" })
      .sort({ name: 1 })
      .limit(2)
      .select("-age");
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
