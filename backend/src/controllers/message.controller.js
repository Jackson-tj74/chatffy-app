import Message from "../models/message.model.js";
import User from "../models/user.model.js";


class messageControllers{

  static  getAllContactedUser = async(req,res)=>{

    try {
     const loggingUser = req.user._id
     const filterUser = await User.find({_id:{$ne:loggingUser}}).select("-password")
     
     return res.status(200).json(filterUser)
        
    } catch (error) {
       console.log(error)
       return res.status(500).json({message:"Internal server error"})
    }
}

static geAllMessages =async(req,res)=>{
  
  try {
    
    const myId = req.user._id
    const {id:userToChatId} = req.params

    const getMessages = await Message.find({
      $or:[
         {senderId:myId, receiverId:userToChatId},
         {senderId:userToChatId, receiverId:myId}
      ]
  })

    return res.status(200).json(getMessages)
  } catch (error) {
     console.log(error)
     return res.status(500).json({message:"Internal severver error"})
  }
}

}

export default messageControllers