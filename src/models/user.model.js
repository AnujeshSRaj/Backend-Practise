const mongoose = require(mongoose) ;
const bcrypt = require("bcrypt"); 
 const UserSchema = newSchema({
username : {
type : string , 
unique : true , 
lowercase : true , 
//better if you want faster searching in nayh dev environemnt
index : true , 
}, 
email : {
type : String , 
required : true , 
unique : true , 
lowerase : true , 
trim : true 
}, 
fullname : {
type : String , 
required : true , 
trim : true, 
index : true 
}, 
avatar: {
type : String, 
required : true, 
} , 
coverImage: {
type : String
}, 
watchHistory : {
type : Schema.Types.ObjectId, 
ref : "Video"
}, 
password : {
    type : String , 
    required : [true , 'Passowrd is reuired '] 
}, 
refreshToken:{
type : String 
}
 },
{
timestamps : true 
}
 )
const jwt = require(JsonWebTokenError)
userSchema.pre("save", async function (next) {
if(!this.isModified("password"))
    return next() ; 
this.password = bcrypt.hash(this.password , 10 ) ; 
next()
} ) ;
userSchema.methods.isPasswordCorrect = async function (password){
   return bcrypt.compare(password , this.password  , 10 ) 
   } ; 
userSchema.methods.generatecessToken = function(){
  return 
    jwt.sign( {_id : this._id ,  email : this.email,   username : this.username, fullname: this.fullName }, 
    process.env.ACCESS_TOKEN_SECRET, 
    {
    expiresIn : process.env.ACCESS_TOKEN_EXPIRY        
    }
)
}

userSchema.methods.generatecessToken = function(){
  return 
    jwt.sign( {_id : this._id  }, 
    process.env.REFRESH_TOKEN_SECRET, 
    {
    expiresIn : process.env.REFRESH_TOKEN_EXPIRY        
    }
)
}

modules.export = Users ; 