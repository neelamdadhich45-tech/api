const express = require('express');
const st=require('../Controller/Student');
const tech=require('../Controller/Teacher');
const course=require('../Controller/Course');
const router = express.Router();

router.get("/getstudentdata",st.getstudentdata)
router.post("/insertstudentdata",st.insertstudentdata)
router.put("/updatestudentdata",st.updatestudentdata)
router.delete("/deletestudentdata/:name",st.deletestudentdata)
// router.delete("/deletestudentdatamore/:name",st.deletestudentdatanew)

router.get("/getteacherdata",tech.getteacherdata)
router.post("/insertteacherdata",tech.insertteacherdata)
router.put("/updateteacherdata",tech.updateteacherdata)
router.delete("/deleteteacherdata/:name",tech.deleteteacherdata)
router.delete("/deleteteacherdatamore/:name",tech.deleteteacherdatanew)

router.get("/getcoursedata",course.getcoursedata)
router.post("/insertcoursedata",course.insertcoursedata)
router.put("/updatecoursedata",course.updatecoursedata)
router.delete("/deletecoursedata/:name",course.deletecoursedata)
router.delete("/deletecoursedatamore/:name",course.deletecourserdatanew)

module.exports = router