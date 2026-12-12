import cloudinary from "../config/cloudnary.js";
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

static geAllMessagesById =async(req,res)=>{
  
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
   
     return res.status(500).json({message:"Internal severver error",error})
  }
}

static sendMessage = async (req,res)=>{
  try {
    
    const{text,image} = req.body

    const senderId = req.user._id
    const {id:receiverId} = req.params

   
    if(receiverId.toString() === senderId.toString()){
      return res.status(400).json({message:"You are sending message to the same user "})
    }
    let imageUrl;


    if(imageUrl){
      const uploadResponse = cloudinary.uploader.upload(image)
      imageUrl: uploadResponse.secure_url
    }

    const message = await Message.create({
      senderId,
      receiverId,
      text,
      image:imageUrl
  })

   return res.status(200).json({message:"message are created sucessfully",message})
  
  } catch (error) {
    return res.status(500).json({message:"Internal server error",error})
  }

}

static getChatPatterns = async(req,res)=>{
    try {
        
        const loggedInUser = req.user._id
        

        const message = await Message.find({
            $or:[{senderId:loggedInUser,receiverId:loggedInUser}]
        })
        const chatPatternIds = [ ...new set( message.map(
          (msg)=>msg.senderId === loggedInUser ?
           msg.receiverId : msg.receiverId )
        )
      ];

        const chatPatterns = await Message.find({_id:{$in:chatPatternIds}})

        return res.status(200).json(chatPatterns)
    } catch (error) {
        return res.status(500).json({message:"Internal server error",error})
    }
}
}

export default messageControllers