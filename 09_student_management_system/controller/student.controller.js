import studentModel from "../model/student.model.js";
import HttpError from "../middleware/HttpError.js";

const registerStudent = async (req, res, next) => {
  try {
    const { name, lastName, email, course, phoneNumber } = req.body;

    const student = {
      name,
      lastName,
      email,
      grId: new Date().getTime(),
      course,
      phoneNumber,
    };

    const newStudent = new studentModel(student);

    await newStudent.save();

    res.status(201).json({
      success: true,
      message: "student data added successfully",
      newStudent,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

const add = async (req, res, next) => {
  try {
    const { name, lastName, email, course, phoneNumber } = req.body;

    const newStudent = await studentModel.create({
      name,
      lastName,
      email,
      course,
      phoneNumber,
    });

    res.status(201).json({
      success: true,
      message: "student data added successfully",
      newStudent,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

const allStudents = async (req, res, next) => {
  try {
    const studentList = await studentModel.find({});

    if (studentList.length === 0) {
      next(new HttpError("student data not found"));
    }

    res.status(200).json({
      success: true,
      message: "student data fetch successfully",
      studentList,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

const getById = async (req, res, next) => {
  try {
    const id = req.params.id;

    const student = await studentModel.findById(id);

    if (!student) {
      next(new HttpError("student with this id not found", 404));
    }

    res
      .status(200)
      .json({ success: true, message: "student found successfully", student });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

export default { registerStudent, add, allStudents, getById };
