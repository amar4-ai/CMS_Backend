const express = require("express")
const { connectDatabase } = require("./dbconnect")
const Blog= require("./model/blogModel")
const cors = require("cors")
const app = express()
app.use(cors())



connectDatabase()

// data lai parse gareko 
app.use(express.json());

app.use(express.urlencoded({extended:true}))

app.get("/blogs", (req, res) => {
    res.json({
        "message": "data is fetch successfully",
        "post_number": "4000"
    })
})
// CREATE BLOG API  
app.post("/blogs", async(req,res)=>{
   const title = req.body.title;
   const subTitle = req.body.subTitle 
   const description = req.body.description


    // Insert to database logic goes here 
   await Blog.create({
        title : title  ,
        subTitle : subTitle,
        description : description
    })
    

    res.status(201).json({
      
        message : "Blog created succesfully"
    })
  
})
//get api // blog databse bata fetch gaerer frontend maa show garxau
app.get("/blogs",async(req,res)=>{
    const blogs =await Blog.find()
    if(blogs.length==0){
        res.status(404).json({
            message:"blogs comming soon"
        })
    }else {
        res.status(200).json({
            message:"Blog fetch successfully",
            blogs:blogs
        })
    }
})

app.listen(3000, (req, res) => {
    console.log("server is going at 4000 port number")
})