const todoModel = require("../models/todoModel");

const createTodoController = async (req, res) => {
  try {
    // console.log("REQ BODY:", req.body);
    const { title, description, createdBy } = req.body || {};
    if (!title || !description) {
      return res.status(401).send({
        success: false,
        message: "Please provivde a valid title and description",
      });
    }
    const todo = new todoModel({ title, description, createdBy });
    const result = await todo.save();
    res.status(201).send({
      success: true,
      message: "Your task has been created",
      result,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "error in create todo api",
      error,
    });
  }
};

//get Todo
const getTodoController = async (req, res) => {
  try {
    //get userID
    const { userId } = req.params;

    //validate
    if (!userId) {
      return res.status(404).send({
        success: false,
        message: "No user found with this ID",
      });
    }

    //find task
    const todos = await todoModel.find({ createdBy: userId });
    if (!todos) {
      return res.status(404).send({
        success: true,
        message: "you have no todos",
      });
    }
    res.status(200).send({
      success: true,
      message: "Your Todos",
      todos,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in get todo api",
    });
  }
};

//delete Todos
const deleteTodoController = async (req, res) => {
  try {
    const { id } = req.params;

    //validation
    if (!id) {
      return res.status(404).send({
        success: false,
        message: "No Todo found with this id",
      });
    }

    //find and Delete
    const todo = await todoModel.findByIdAndDelete({ _id: id });
    if (!todo) {
      return res.status(404).send({
        success: false,
        message: "No task Found",
      });
    }
    res.status(200).send({
      success: true,
      message: "Your Task Deleted",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in Delete todo api",
      error,
    });
  }
};

//update todos
const updateTodoController = async (req, res) => {
  try {
    const { id } = req.params;
    //validate
    if (!id) {
      return res.status(404).send({
        success: false,
        message: "Please provide a todo id",
      });
    }
    //update todo
    const data = req.body;
    const todo = await todoModel.findByIdAndUpdate(
      id,
      { $set: data },
      { returnOriginal: false },
    );
    res.status(200).send({
      success: true,
      message: "Your Todo update Successfully",
      todo,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "error in a update api",
      error,
    });
  }
};
module.exports = {
  createTodoController,
  getTodoController,
  deleteTodoController,
  updateTodoController,
};
