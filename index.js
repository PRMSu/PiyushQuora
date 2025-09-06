    const express=require("express");
    const app=express();
    const port=8080;
    const path=require("path");
    const { v4: uuidv4 } = require('uuid');
    const methodOverride=require("method-override");

     


    app.use(express.urlencoded({extended:true}));
    app.use(methodOverride("_method"));
    app.set("view engine","ejs");
    app.set("views",path.join(__dirname, "views"));
    app.use(express.static(path.join(__dirname, "public")));
    let posts=[
        {
            id: uuidv4(),
            username:"apnacollege",
            content:"I love coding"
        },
        {
            id:uuidv4(),
            username:"Piyush",
            content:"I love gwalior"
        },
        {
            id:uuidv4(),
            username:"aparnapandey",
            content:"I love mgd classes"
        }
    ]
    app.get("/posts",(req,res)=> {
        res.render("index.ejs",{posts});
    })
    app.get("/posts/new",(req,res)=>{//form a gaya
        res.render("new.ejs");
    });
    app.post("/posts",(req,res)=>{//form submit hooa
        let {username,content}=req.body;//form ka data  hamare pass a gaya and hmne new post create kr diya
        let id=uuidv4();
        posts.push({id,username,content});//we create new post
        res.redirect("/posts");//to display all posts

    });
    app.get("/posts/:id",(req, res)=>{
        let{id}=req.params;
        console.log(id);
        let post=posts.find((p)=>id ===p.id);
        
        res.render("show.ejs",{post});
    });
    app.patch("/posts/:id",(req,res)=>{
        let {id}=req.params;
        let newContent=req.body.content;
        let post=posts.find((p)=>id ===p.id);
        post.content=(newContent);
        console.log(post);
        res.redirect("/posts");
    });
    app.get("/posts/:id/edit",(req,res)=>{
        let{id}=req.params;
        let post=posts.find((p) => id===p.id);
        res.render("edit.ejs",{post});
    })
    app.delete("/posts/:id",(req,res)=>{
        let {id}=req.params;
         posts=posts.filter((p) => id!==p.id);
        res.redirect("/posts");
    })

app.listen(port, ()=>{
    console.log("listening to port:8080");
});
