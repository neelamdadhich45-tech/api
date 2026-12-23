const database = require("../database/db");
const getstudentdata = async(req, res) => {
    try
    {
    let db=await database();
    const result = await db.collection("student").find({}).toArray();
    res.send({
            "status":200,
            "message":result
        })
    }
     catch (err) {
        console.log(err);
         res.send({
            "status":400,
            "message":err
        })
    }
}

const insertstudentdata= async(req, res) => {
    try {

    let db=await database();
    const result = await db.collection("student").insertOne(req.body)
    if(result.acknowledged==true) {
         res.send({
        "status":200,
        "message":"data insertes successfully",
        "data":req.body
    })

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

}



const updatestudentdata=async(req, res) => {
    try{
        let db=await database();
    const result = await db.collection("student").updateOne({ name: req.query.a }, { $set: req.body })
    res.send({
        "status":200,
        "message": "data updated successfully",
        "data":req.body,
        "rs":result
    })
}
catch(err){
    console.log(err);
    res.send({
        "status":400,
        "message":err
    })
}
}

const deletestudentdata=async(req, res) => {
    try{
        let db=await database();
    const result = await db.collection("student").deleteOne({name:req.params.name})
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




const deletestudentdatanew=async(req, res) => {
    try{
        let db=await database();
    const result = await db.collection("student").deleteMany({name:req.params.name})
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
module.exports = {getstudentdata, insertstudentdata, updatestudentdata, deletestudentdata,deletestudentdatanew}