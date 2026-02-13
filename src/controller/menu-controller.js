const {StatusCodes}=require('http-status-codes')
const menuService=(req,res)=>{
  
    return res.status(StatusCodes.OK).json({
        success:true,
        message:"Pani Puri",
        data:{},
        error:{}

    })
}

module.exports={menuService}