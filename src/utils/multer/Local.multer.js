import multer from "multer"
import path from "node:path"
import fs from "node:fs"


export const fileValidation={
    images:["image/png","image/jpg","image/gif","image/jpeg","image/wehp"],
    videos:["video/mp4","video/mpeg","video/jpeg","video/mj2"],
    audios:["audio/3gpp2","audio/aac","audio/mp3"],
    documents:["application/pdf","application/vnd.openxmlformats-officedocument.wordprocessingml.document"]

}
export const localFileUpload=({customPath="general",validation=[]})=>{
    const basePath=`uploads/${customPath}`          
    const storage=multer.diskStorage({
        destination:(req,file,cb)=>{
            let userBasePath=basePath                 
            if(req.user?._id)userBasePath+=`/${req.user?._id}`
            const fullPath=path.resolve(`./src/${userBasePath}`)
            if(!fs.existsSync(fullPath))fs.mkdirSync(fullPath,{recursive:true})
            cb(null,path.resolve(fullPath))
        },   
        filename:(req,file,cb)=>{
            const uniqueFilename=Date.now()+"-"+Math.round(Math.random()*1e9)+"-"+file.originalname
            file.finalPath=`${basePath}/${req.user._id}/${uniqueFilename}`
           cb(null,uniqueFilename)
        }
    })
    const fileFilter=(req,file,cb)=>{
        if(validation.includes(file.mimetype)){
            cb(null,true)
        }else{
            return cb(new Error("Invalid file Type"),false)
        }
    }

    return multer({fileFilter,storage})
}