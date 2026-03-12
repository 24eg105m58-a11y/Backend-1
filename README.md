Backend Development.
1.Generate package.json file(contains complete information of our project)
npm init -y
2.Create HTTP server.
-Install express module.
npm install express or npm i express
-Import express module

    -install monitor to restart server for every change
    npm install -g nodemon

3.create API.
REST API: REspresentational State Transfer, special api.
structure of route: app.METHOD(path,request handler)
medhod:get,post,put,update->crud operations
path:'/<url>'
request handler{
(request,response)=>{//callback fucntion,
response.json("any javascript message to confirm working status")
}
}
//api handle's the request

###

create employees collection amd insert 5 emp documents with belo structure
{
empId:"",
name:"",
skills:[],
expriences:[
{
companyName:"",
yeardOfExp:""
}
]
}
1.find emps with react skill.
2.add new skills "Express".
3.Add neww Experience
4.Delete first experience.
5.add adress to emp whose name is "vikas".

Hashing.
-> Handling unavailable resources.
->status codes:
200-success
201-created
400-bad request
401-unauthorised
404-not found
500-server error

-> Validators during update.
runValidators:true

-> Hashing Password.(bcryptjs)

-> Unique fields.
-> Refined Version old error handling middleware.
