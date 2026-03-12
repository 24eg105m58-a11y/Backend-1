//create http server
import exp from "express";
const app = exp(); //app is a special variable name used for express app,
//internally contains http server
import { productApp } from "./APIs/ProductAPI.js";
import { userApp } from "./APIs/UserAPI.js";

//use body parser middleware
app.use(exp.json()); //take and convert json->js

//creating user defined middleware's
function middleware1(req, res, next) {
  // res.json({ message: "response from middleware 1" });
  console.log("middleware 1 on console");
  //if we not used response or next() it will wait infenitely
  next(); //using next forward to next middleware or router
}

//creating another middleware
function middleware2(req, res, next) {
  console.log("middleware 2 on console");
  next();
}
//calling middlewares
// app.use(middleware1);
// app.use(middleware2);

//forward req to userApi if path starts with /user-api
app.use("/user-api", userApp);

//forward req to productApi if path starts with /product-api
app.use("/product-api", productApp);

const port = 1424; //any number as port.
app.listen(port, () => console.log(`Server listening to port ${port}...`));

