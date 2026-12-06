const jwt = require("jsonwebtoken");

const mongoose = require(Schema/mongoose) ; 

const VideoSchema = new Schema({
    videoFile :  {
        type : String , 
        required : true 
    }, 
    thumbnail: {
        type : String , 
        required : true 
    }, 
title: {
 type : String , 
 required : true 
    }, 
description: {
type : String , 
required : true 
}, 
views: {
type : Number , 
default : 0 
}, 
isPublished : {
type : Boolean, 
default : true 
}, 
Owner : {
type : Schema.Types.ObjectId , 
ref : "User" ,
unique : true 
},
},
{
timestamps : true   
}
) ; 

module.export = VideoSchema ; 