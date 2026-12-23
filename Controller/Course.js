const database = require("../database/db");
const getcoursedata = async(req, res) => {
    try{
        let db=await database();
    const result = await db.collection("course").find({}).toArray();
    
    res.send({
            "status":200,
            "message":result
        });
    }
    catch (err) {
        console.log(err);
         res.send({
            "status":400,
            "message":err
        })
    }
};

const insertcoursedata=async(req, res) => {
    try{
        let db=await database();
    const result = await db.collection("course").insertOne(req.body)
    if(result.acknowledged==true){
         res.send({
        "status":200,
        "message":"Course insertes successfully",
        "data":req.body
    });

    }
    else{
        res.send({
            "status":400,
            "message": "something went wrong, please try again",

            "rs": result
        })
    }
}
    catch(err){
    console.log(err);
    res.send({
        "status":400,
        "message":err
    })
}
};

const updatecoursedata=async(req, res) => {
    try{
        let db=await database();
    const result = await db.collection("course").updateOne({ name: req.query.name }, { $set: req.body })
    res.send({
        "status":200,
        "message": "Course updated successfully",
        "data":req.body,
        "rs":result
    });
}
catch(err){
    console.log(err);
    res.send({
        "status":400,
        "message":err
    })
}
};

const deletecoursedata=async(req, res) => {
    try{
        let db=await database();
    const result = await db.collection("course").deleteOne({courseName:req.params.name})
    if(result.deletedCount>0) {
    res.send({
        "status":200,
        "message":"Course deleted successfully",
        "id":req.params.id,
        "rs": result
    });
}
else{
    res.send({
            "status":400,
            "message": "something went wrong, please try again"
        })
}
    }
catch(err){
    console.log(err);
    res.send({
        "status":400,
        "message":err
    })
}
};



const deletecourserdatanew=async(req, res) => {
    try{
        let db=await database();
    const result = await db.collection("course").deleteMany({name:req.params.name})
    if(result.deletedCount>0) {
    res.send({
        "status":200,
        "message":"data deleted successfully",
        "name":req.params.name,
        "rs": result
    })
}
else{
     res.send({
            "status":400,
            "message": "something went wrong, please try again"
        })
    }
}
    catch(err){
    console.log(err);
    res.send({
        "status":400,
        "message":err
    })
}
}


module.exports = {getcoursedata, insertcoursedata, updatecoursedata, deletecoursedata,deletecourserdatanew}