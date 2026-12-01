import {v2 as cloudinary} from "cloudinary"
import ENV from "./env.js"

cloudinary.config({
    cloudinary_api: ENV.CLOUDINARY_API_KEY,
    cloudinary_secret_key: ENV.CLOUDINARY_SECRET_KEY,
    cloudinary_name: ENV.CLOUDINARY_CLOUD_NAME

})
export default cloudinary