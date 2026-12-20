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

const studentDeleteById = async (req, res, next) => {
  try {
    const id = req.params.id;

    const student = await studentModel.findByIdAndDelete(id);

    console.log("deleted", student);

    if (!student) {
      next(new HttpError("failed to delete student with this id ", 400));
    }

    res
      .status(200)
      .res.json({ success: true, message: "student deleted with this id" });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

const deleteAll = async (req, res, next) => {
  try {
    await studentModel.deleteMany();

    res.status(200).json({ success: true, message: "student list deleted" });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

const updateStudent = async (req, res, next) => {
  try {
    const { id } = req.params;

    const updateStudent = await studentModel.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updateStudent) {
      return next(
        new HttpError("failed to updata student data with this id", 400),
      );
    }
    res
      .status(200)
      .json({ success: true, message: "student data upodate successfully" });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

const manualUpdate = async (req, res, next) => {
  try {
    const { id } = req.params;

    const studentUpdate = await studentModel.findById(id);

    if (!studentUpdate) {
      return next(new HttpError("Student not found", 404));
    }

    const update = Object.keys(req.body);

    const allowedField = ["name", "lastName", "email", "course", "phoneNumber"];

    const isValidUpdates = update.every((field) =>
      allowedField.includes(field),
    );

    if (!isValidUpdates) {
      return next(new HttpError("Only allowed fields can be updated", 400));
    }

    update.forEach((field) => {
      studentUpdate[field] = req.body[field];
    });

    await studentUpdate.save();

    res.status(200).json({
      success: true,
      message: "Student data updated successfully",
      studentUpdate,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};
export default {
  registerStudent,
  add,
  allStudents,
  getById,
  studentDeleteById,
  deleteAll,
  updateStudent,
  manualUpdate,
};
