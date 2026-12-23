const database = require("../database/db");
const getteacherdata = async(req, res) => {
    try{
        let db=await database();
    const result = await db.collection("teacher").find({}).toArray();
    
    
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

const insertteacherdata=async(req, res) => {
    try {

    let db=await database();
    const result = await db.collection("teacher").insertOne(req.body)
    if(result.acknowledged==true) {
    res.send({
        "status":200,
        "message":"Teacher insertes successfully",
        "data":req.body
    });
}
    else {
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

const updateteacherdata=async(req, res) => {
    try{
        let db=await database();
    const result = await db.collection("teacher").updateOne({ name: req.query.name }, { $set: req.body })
    res.send({
        "status":200,
        "message": "Teacher updated successfully",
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

const deleteteacherdata=async(req, res) => {
    try{
        let db=await database();
    const result = await db.collection("teacher").deleteOne({name:req.params.name})
    if(result.deletedCount>0) {
    res.send({
        "status":200,
        "message":"Teacher deleted successfully",
        "name":req.params.id,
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


const deleteteacherdatanew=async(req, res) => {
    try{
        let db=await database();
    const result = await db.collection("teacher").deleteMany({name:req.params.name})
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

module.exports = {getteacherdata, insertteacherdata, updateteacherdata, deleteteacherdata,deleteteacherdatanew}