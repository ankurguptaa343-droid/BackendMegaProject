class ApiError extends Error{
    constructor(
       statusCode,
       message="something went wrong",
       error=[],
       statck=""
    ){
        super(message)
        this.statusCode=statusCode
        this.data=null
        this.message=message
        this.success=false
        this.error=this.error
 

        if(statck){
            this.statck=statck
        }else{
            Error.captureStackTrace(this,this.constructor)
        }
    }
}
export {ApiError}