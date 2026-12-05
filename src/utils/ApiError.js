class ApiError extends Error {
constructor(
    statusCode, 
    message= "Something went Wrong", 
    error = [], 
    statck = ""
){
 super(message) ; 
 this.statusCode = statusCode; 
 this.data = null ; 
 this.message = message ; 
 this.success = false ;  
 this.errors = this.errors ; 
if( statck){
 this.stack = statck ; 
}else{
Error.captureStackTrace(targetObject)
}
}
}
module.exports = ApiError ; 