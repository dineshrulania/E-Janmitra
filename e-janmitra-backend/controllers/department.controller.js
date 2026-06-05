import Department from "../models/Department.js";

export const createDepartment = async (req, res) => {
  try {

    const { name, description, contactEmail } = req.body;

    const department = await Department.create({
      name,
      description,
      contactEmail
    });

    res.status(201).json(department);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }
};

export const getDepartments = async (req, res) => {

  try {

    const departments = await Department.find();

    res.json(departments);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};