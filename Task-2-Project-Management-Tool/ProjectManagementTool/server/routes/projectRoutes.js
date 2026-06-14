console.log("Project Routes Loaded");
const router = require("express").Router();
const Project = require("../models/Project");

router.post("/", async(req, res) => {

    const project =
        await Project.create(req.body);

    res.json(project);

});

router.get("/", async(req, res) => {

    const projects =
        await Project.find();

    res.json(projects);

});
router.delete("/:id", async(req, res) => {

    await Project.findByIdAndDelete(req.params.id);

    res.json({
        message: "Project Deleted"
    });

});

module.exports = router;