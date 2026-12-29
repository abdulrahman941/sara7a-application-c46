import multer from "multer"


export const fileValidation={
    images:["image/png","image/jpg","image/gif","image/jpeg","image/wehp"],
    videos:["video/mp4","video/mpeg","video/jpeg","video/mj2"],
    audios:["audio/3gpp2","audio/aac","audio/mp3"],
    documents:["application/pdf","application/vnd.openxmlformats-officedocument.wordprocessingml.document"]

}
export const cloudFileUpload=({validation=[]})=>{
    const storage=multer.memoryStorage({
        filename:(req,file,cb)=>{
           cb(null,file.originalname)
        }
    })
    const fileFilter=(req,file,cb)=>{
        if(validation.includes(file.mimetype)){
            cb(null,true)
        }else{
            return cb(new Error("Invalid file Type"),false)
        }
    }
     const upload=multer({fileFilter,storage})
    return upload
}   