
import express from "express"
import studentController from "../controller/student_controller.js"



const router = express.Router();


router.post("/add", studentController.add)

router.get("/allStudents", studentController.getAllStudentData)

router.delete("/deleteAll", studentController.deleteAll)

router.get("/:id", studentController.getStudentById)

router.delete("/:id", studentController.deleteStudentById)

router.patch("/:id",studentController.Update)

export default router