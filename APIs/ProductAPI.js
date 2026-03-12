//create min-express app(serparate route)
import exp from "express";
export const productApp = exp.Router(); //replace app->userApp

//create product API with below operations
//create an array for products
let products = [];
//read all products
productApp.get("/products", (req, res) => {
  //send response
  res.json({ message: "All products", payload: products });
});

//read product by id
productApp.get("/products/:brand", (req, res) => {
  //get url of brand
  let brandUrl = req.params.brand;
  //find prodcut by brand usinf url(brand)
  let ProductByBrand = products.find((req, res) => req.brand == brandUrl);
  //if brand not found return response not found
  if (ProductByBrand == undefined) {
    return res.json({ message: "That Brand not found" });
  }
  //if found return found and products of that brand
  res.json({ message: "found", payload: products.brand });
});

//adding products to the products array
productApp.post("/products", (req, res) => {
  //gettinf product from req.http body
  const newProduct = req.body;
  //pushing products into the array
  products.push(newProduct);
  //responding with message and products
  res.json({ message: "Product Added to cart", payload: products });
});

//updating a product
productApp.put("/products", (req, res) => {
  //to update taking body of put method
  const modifiedProduct = req.body;
  //getting index of product from modifiedproduct
  const indexOfOldProduct = products.findIndex(
    (req) => req.id == modifiedProduct.id,
  );
  //of product not found return not foound response
  if (indexOfOldProduct == -1) {
    return res.json({ message: "not found/ not modified" });
  }
  //using slice method for updating
  products.splice(indexOfOldProduct, 1, modifiedProduct);
  res.json({ message: "product Updated:", payload: products });
});

//delete a product by id
productApp.delete("/products/:productId", (req, res) => {
  //getting product id from url ,use Number class to make string ->number
  let productUrl = Number(req.params.productId);
  //finding index from product url id
  let productIndex = products.findIndex(
    (reqProduct) => Number(reqProduct.productId) === productUrl,
  );
  //if product not found returnn not response
  if (productIndex === -1) {
    return res.json({ message: "product not found with that id" });
  }
  //using splice method to delete
  products.splice(productIndex, 1);
  //response as product deleted and rest products
  res.json({ message: "product Deleted", payload: products });
});
