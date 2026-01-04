const expresss = require("express");
const router = expresss.Router();
const createDatabaseConnection = require("../db");
const validateMiddleware = require("../middleware/validate");
const courseValidator = require("../validator/courses");

// getting all courses
router.get(
    '/',
    // courseValidator.getCourse,
    // validateMiddleware,
    async (req, res)=>{
        try{
            const connection = await createDatabaseConnection();
       const [results] = await connection.query(
      "SELECT * FROM `courses`"
    );
    res.status(200).json({
          success: true,
          message: "Getting list of courses",
          data: results,
        });
        }catch (error){
res.status(500).json({
        sucess: false,
        message: "internal server error",
        error: error.message,
      });
        }
    })

// router.get("/", (req, res) => {
//   return res.status(400).json({
//     success: false,
//     message: "ID is required",
//   });
// });
router.get(
    // "/:id",
   "/:id",
  courseValidator.getCourse,
  validateMiddleware,
  async (req, res) => {
    try {
      const connection = await createDatabaseConnection();
      const courseId = req.params.id;
      const [results] = await connection.query(
        "SELECT * FROM `courses` where `id` = ? ",
        [courseId]
      );
      if (results.length === 0) {
        res.status(404).json({
          success: false,
          message: "course not found",
        });
      } else {
        res.status(200).json({
          success: true,
          message: "Getting course by id",
          data: results[0],
        });
      }
    } catch (error) {
      res.status(500).json({
        sucess: false,
        message: "internal server error",
        error: error.message,
      });
    }
  }
);
// creating new course
router.post(
  "/",
  courseValidator.createCourse,
  validateMiddleware,
  async (req, res) => {
     const { course_name, fees, duration, end_day } = req.body;
      const connection = await createDatabaseConnection();
    try {
        const [results] = await connection.query(
        "INSERT INTO courses (course_name,fees, duration, end_day) VALUES (?,?,?,?)",
        [course_name, fees, duration, end_day]
      );
    //   we are inserting here so how it is checking from validators because it has called uppar
      res.status(201).json({
        sucess: true,
        message: "Course created!",
      });
    } catch (error) {
      res.status(500).json({
        sucess: false,
        message: "internal server error",
        error: error.message,
      });
    }
  }
);


module.exports = router;
