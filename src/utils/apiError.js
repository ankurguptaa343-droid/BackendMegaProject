class ApiError extends Error{
    constructor(
       statusCode,
       message="something went wrong",
       Error=[],
       stack=""
    ){
        super(message)
        this.statusCode=statusCode
        this.data=null
        this.message=message
        this.success=false
        this.error=this.error
 

        if(stack){
            this.statck=stack
        }else{
            Error.captureStackTrace(this,this.constructor)
        }
    }
}
export {ApiError}