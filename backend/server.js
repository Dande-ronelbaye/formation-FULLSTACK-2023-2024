const express= require('express')
const app =express()

const mongoose=require ('mongoose')
mongoose.connect( 'mongodb://localhost:27017/angularDB')

const UserSchema=new mongoose.Schema({
    name:String ,
    prenom:String,
    age:Number 
})

const UserModel =mongoose.model( "users", UserSchema)

app.get("/getUsers",(req, res)=>{
    UserModel.find({}).then(function(users){
        res.json(users)
    }).catch(function(err){
        console.log(err )
    })
})

app.listen(3001,()=> {
    console.log("Server is running...")
})

//console.log("bonjour Dande ");