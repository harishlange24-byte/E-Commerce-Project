import dotenv from "dotenv";
dotenv.config({ path: ".env" });

console.log("MONGO_URI =", process.env.MONGO_URI);
jest.mock("imagekit", () => {
  return jest.fn().mockImplementation(() => ({
    upload: jest.fn(),
    deleteFile: jest.fn()
  }));
});
import request from "supertest";
import mongoose from "mongoose";



import app from "../app.js";
import connectDB from "../DB/db.js";
import userModel from "../model/user.model.js";
import ProductModel from "../model/product.model.js";
import bcrypt from "bcryptjs";
import  jwt  from "jsonwebtoken";
import CartModel from "../model/cart.model.js";
import AddressModel from "../model/address.model.js";



beforeAll(async () => {
  await connectDB();
});

afterAll(async () => {
  await mongoose.connection.close();
});

describe("Register API", () => {

  it("should register a new user", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({
        username: `daddu${Date.now()}`,
        email: `test${Date.now()}@gmail.com`,
        password: "12345"
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  it("should fail when username is missing", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({
        email: `test${Date.now()}@gmail.com`,
        password: "12345"
      });

    expect(res.statusCode).toBe(400);
  });

  it("should fail when email is missing", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({
        username: "daddu",
        password: "12345"
      });

    expect(res.statusCode).toBe(400);
  });

  it("should fail when password is missing", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({
        username: "daddu",
        email: `test${Date.now()}@gmail.com`
      });

    expect(res.statusCode).toBe(400);
  });

  it("should fail if user already exists", async () => {
    const user = {
      username: `daddu${Date.now()}`,
      email: `duplicate${Date.now()}@gmail.com`,
      password: "12345"
    };

    await request(app)
      .post("/api/auth/register")
      .send(user);

    const res = await request(app)
      .post("/api/auth/register")
      .send(user);

    expect(res.statusCode).toBe(409);
    expect(res.body.success).toBe(false);
  });

});

describe("Login API", ()=>{
  const user = {
    username : `goku${Date.now()}`,
    email: `goku${Date.now()}@gmail.com`,
    password:"12345",
  }

  beforeAll(async ()=>{
    await request(app)
    .post("/api/auth/register")
    .send(user)
   
  })

  it("should login existing user", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({
        email: user.email,
        password: user.password,
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  it("should fail when email is missing", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({
        password: user.password,
      });

    expect(res.statusCode).toBe(400);
  });

  it("should fail when password is missing", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({
        email: user.email,
      });

    expect(res.statusCode).toBe(400);
  });

  it("should fail when email does not exist", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({
        email: "notfound@gmail.com",
        password: "12345",
      });

    expect(res.statusCode).toBe(401);
  });

  it("should fail when password is incorrect", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({
        email: user.email,
        password: "wrongpassword",
      });

    expect(res.statusCode).toBe(401);
  });

it("should set token cookie ",async ()=>{
  const user = {
    username : `harry${Date.now()}`,
    email:`harry${Date.now()}@gmail.com`,
    password:`123456`
  }
  await request(app)
  .post("/api/auth/register")
  .send(user)

  const res  = await request(app)
  .post("/api/auth/login")
  .send({
    email:user.email,
    password:user.password
  })
  
  
  expect(res.statusCode).toBe(200)
  expect(res.headers["set-cookie"]).toBeDefined()

 
  
})




})



describe("Logout API", () => {
  it("should logout user successfully", async () => {
    const res = await request(app)
      .post("/api/auth/logout");

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  it("should clear token cookie", async () => {
    const res = await request(app)
      .post("/api/auth/logout");

    expect(res.headers["set-cookie"]).toBeDefined();
  });
});


describe("Profile API",()=>{
  it("should fail without token",async ()=>{
    const res = await request(app)
    .get("/api/auth/profile")

    expect(res.statusCode).toBe(401)
  })


  it("should return profile with valid token ",async()=>{
    const user ={
      username : `goku${Date.now()}`,
    email: `goku${Date.now()}@gmail.com`,
    password: "12345",
  
    }

    await request(app)
    .post("/api/auth/register")
    .send(user)

    const loginRes = await request(app)
    .post("/api/auth/login")
    .send({
      email:user.email,
      password:user.password
    })
    const cookies = loginRes.headers["set-cookie"]

    const res  = await request(app)
    .get("/api/auth/profile")
    .set("Cookie",cookies)

    expect(res.statusCode).toBe(200)
    expect(res.body.success).toBe(true)
  })
})


describe("Forgot password API ",()=>{

  it("should send reset email ", async ()=>{
    const user = {
      username : `goku${Date.now()}`,
      email:`goku${Date.now()}@gmail.com`,
      password:"12345",
    }

    await request(app)
    .post("/api/auth/register")
    .send(user)

    const res = await request(app)
    .post("/api/password/forgot-password")
    .send({
      email:user.email
    })
    expect(res.statusCode).toBe(200)
    expect(res.body.success).toBe(true)
  })



  it("should fail when email is missing",async ()=>{
    const res = await request(app)
    .post("/api/password/forgot-password")
    .send({})

    expect(res.statusCode).toBe(404)
  })

  it("should fail when user does not exist ",async()=>{
    const res = await request(app)
    .post("/api/password/forgot-password")
    .send({
      email:"notfound@gmail.com"
    })

    expect(res.statusCode).toBe(404)
  })
})


describe("Reset Password API ",()=>{
  it("should fail with invalid toke ",async()=>{
  const res = await request(app)
  .post("/api/password/reset-password/invalidtoken")
  .send({
    password:"newpassword123"
  })
  expect(res.statusCode).toBe(404)
  })


  it("should fail when password is missing", async () => {
  const res = await request(app)
    .post("/api/password/reset-password/invalidtoken")
    .send({});

  expect(res.statusCode).toBe(404);
});

it("should reset password successfully ",async()=>{

const userData = {
  username:`goku${Date.now()}`,
  email:`goku${Date.now()}@gmail.com`,
  password:"12345"
}

await request(app)
.post("/api/auth/register")
.send(userData)

const user =  await userModel.findOne({
  email : userData.email
})

const resetToken = user.getResetPasswordToken()

await user.save({
  validateBeforeSave:false
})

const res = await request(app)
.post(`/api/password/reset-password/${resetToken}`)
.send({
  password:"newpassword123",
})
expect(res.statusCode).toBe(200)
expect(res.body.success).toBe(true)

})

})


describe("Product API",()=>{
  it("should get all products", async () => {
  const res = await request(app)
    .get("/api/product/products");

  expect(res.statusCode).toBe(200);
  expect(res.body.success).toBe(true);
  expect(Array.isArray(res.body.products)).toBe(true);
});

it("should get product by id", async () => {
  const product = await ProductModel.create({
    title: `IPhone${Date.now()}`,
    description: "Apple phone",
    stock: 10,
    price: 50000,
    category: "Mobiles"
  });

  const res = await request(app)
    .get(`/api/product/product/${product._id}`);

  expect(res.statusCode).toBe(200);
  expect(res.body.success).toBe(true);
});


it("should fail for invalid product id", async () => {
  const res = await request(app)
    .get("/api/product/product/123");

  expect(res.statusCode).toBe(500);
});


it("should search product", async () => {
  await ProductModel.create({
    title: `Samsung Galaxy ${Date.now()}`,
    description: "Phone",
    stock: 10,
    price: 50000,
    category: "Mobiles"
  });

  const res = await request(app)
    .get("/api/product/search?search=Samsung");

  expect(res.statusCode).toBe(200);
  expect(res.body.success).toBe(true);
  expect(res.body.count).toBeGreaterThan(0);
});

it("should get reviews", async () => {
  const product = await ProductModel.create({
    title: `Laptop${Date.now()}`,
    description: "Gaming",
    stock: 5,
    price: 100000,
    category: "Electronics"
  });

  const res = await request(app)
    .get(`/api/product/getReview/${product._id}`);

  expect(res.statusCode).toBe(200);
  expect(res.body.success).toBe(true);
});

async function createAdmin() {
  
  const user = await userModel.create({
    username:`admin${Date.now()}`,
    email:`admin${Date.now()}@gmail.com`,
    password:"12345",
    role:"admin"
  })


const login =  await request(app)
  .post("/api/auth/login")
  .send({
    email:user.email,
    password:"12345"
  })

  return login.headers["set-cookie"]
}

  it("should create product ",async()=>{
    const cookies = await createAdmin();
    const res = await request(app)
    .post("/api/product/create")
    .set("Cookie",cookies)
    .send({
      title:`IPhone${Date.now()}`,
      description:"Apple",
      stock:10,
    price:50000,
    category:"Mobiles"    })
 

  expect(res.statusCode).toBe(200)
  expect(res.body.success).toBe(true)
   })


it("should fail without admin", async () => {
  const res = await request(app)
    .post("/api/product/create")
    .send({
      title: "IPhone"
    });

  expect(res.statusCode).toBe(401);
});

it("should update product", async () => {
  const cookies = await createAdmin();

  const product = await ProductModel.create({
    title: `IPhone${Date.now()}`,
    description: "Phone",
    stock: 10,
    price: 50000,
    category: "Mobiles"
  });

  const res = await request(app)
    .post(`/api/product/update/${product._id}`)
    .set("Cookie", cookies)
    .send({
      price: 70000
    });

  expect(res.statusCode).toBe(200);
  expect(res.body.success).toBe(true);
});

it("should delete product", async () => {
  const cookies = await createAdmin();

  const product = await ProductModel.create({
    title: "Delete Me",
    description: "Phone",
    stock: 10,
    price: 50000,
    category: "Mobiles",
    
  });

  const res = await request(app)
    .post(`/api/product/delete/${product._id}`)
    .set("Cookie", cookies);

  expect(res.statusCode).toBe(200);
  expect(res.body.success).toBe(true);
});
   

})

describe("Cart API ",()=>{
let token;
let user;
let product;

beforeEach(async()=>{
  user = await userModel.create({
    username:`user${Date.now()}`,
    email:`user${Date.now()}@gmail.com`,
    password:await bcrypt.hash("12345",10),
    role:"user"
  })

  token = jwt.sign(
    {
      id:user._id,
      role:"user"
    },
    process.env.JWT_SECRET
  )

  product = await ProductModel.create({
    title:`Iphone${Date.now()}`,
    description:"test",
    price:1000,
  stock:10,
category:"mobiles"
  })
})


it("should add product to cart", async ()=>{
  const res = await request(app)
  .post("/api/cart/add")
  .set("Cookie",[`token=${token}`])
  .send({
    product:product._id
  })
  expect(res.statusCode).toBe(201)
})

it("shoudl fail if product does not exist", async()=>{
  const res = await request(app)
  .post("/api/cart/add")
  .set("Cookie",[`token=${token}`])
  .send({
    product : new mongoose.Types.ObjectId()
  })

  expect(res.statusCode).toBe(404)
})

it("should fail without token", async () => {
  const res = await request(app)
    .post("/api/cart/add")
    .send({
      product: product._id
    });

  expect(res.statusCode).toBe(401);
});


it("should get Cart",async ()=>{
  await CartModel.create({
    user:user._id,
    items:[
      {
        product:product._id,
        quantity:1
      }
    ]
  })

  const res = await request(app)
  .get("/api/cart/get")
  .set("Cookie",[`token=${token}`])

  expect(res.statusCode).toBe(200)
  expect(res.body.success).toBe(true)
})

it("should fail if cart not found", async () => {
  const res = await request(app)
    .get("/api/cart/get")
    .set("Cookie", [`token=${token}`]);

  expect(res.statusCode).toBe(404);
});

it("should remove one quantity", async () => {
  await CartModel.create({
    user: user._id,
    items: [
      {
        product: product._id,
        quantity: 2
      }
    ]
  });

  const res = await request(app)
    .patch("/api/cart/remove")
    .set("Cookie", [`token=${token}`])
    .send({
      product: product._id
    });

  expect(res.statusCode).toBe(200);
});

it("should delete product from cart", async () => {
  await CartModel.create({
    user: user._id,
    items: [
      {
        product: product._id
      }
    ]
  });

  const res = await request(app)
    .delete("/api/cart/delete")
    .set("Cookie", [`token=${token}`])
    .send({
      product: product._id
    });

  expect(res.statusCode).toBe(200);
});


it("should clear cart", async () => {
  await CartModel.create({
    user: user._id,
    items: [
      {
        product: product._id
      }
    ]
  });

  const res = await request(app)
    .delete("/api/cart/clear")
    .set("Cookie", [`token=${token}`]);

  expect(res.statusCode).toBe(200);
});

it("should return total items", async () => {
  await CartModel.create({
    user: user._id,
    items: [
      {
        product: product._id,
        quantity: 5
      }
    ]
  });

  const res = await request(app)
    .get("/api/cart/totalItems")
    .set("Cookie", [`token=${token}`]);

  expect(res.statusCode).toBe(200);
  expect(res.body.TotalItems).toBe(5);
});

it("should return total price", async () => {
  await CartModel.create({
    user: user._id,
    items: [
      {
        product: product._id,
        quantity: 2
      }
    ]
  });

  const res = await request(app)
    .get("/api/cart/totalPrice")
    .set("Cookie", [`token=${token}`]);

  expect(res.statusCode).toBe(200);
  expect(res.body.totalPrice).toBe(2000);
});


afterEach(async ()=>{
  await CartModel.deleteMany({});
  await ProductModel.deleteMany({});
  await userModel.deleteMany({});
})

})


describe("Address API",()=>{

  let user;
  let product;
  let address;

  beforeEach(async ()=>{
    await AddressModel.deleteMany({});
    await userModel.deleteMany({});

    user = await userModel.create({
      username : `user${Date.now()}`,
      email:`user${Date.now()}@gmail.com`,
      password:"12345",
      role:"user"
    })

    token = jwt.sign({
      id:user._id,
      role:"user"
    },process.env.JWT_SECRET)
  })

  it("should create address", async () => {
  const res = await request(app)
    .post("/api/address/createAddress")
    .set("Cookie", [`token=${token}`])
    .send({
      fullName: "Goku",
      phone: "9999999999",
      addressLine1: "Khar",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400001",
      country: "India"
    });

  expect(res.statusCode).toBe(201);
  expect(res.body.success).toBe(true);
});

  
  
it("should fail without token", async () => {
  const res = await request(app)
    .post("/api/address/createAddress")
    .send({
      fullName: "Goku"
    });

  expect(res.statusCode).toBe(401);
});


it("should get address", async () => {
  await AddressModel.create({
    user: user._id,
    fullName: "Goku",
    phone: "9999999999",
    addressLine1: "Khar",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400001"
  });

  const res = await request(app)
    .get("/api/address/getAddress")
    .set("Cookie", [`token=${token}`]);

  expect(res.statusCode).toBe(200);
  expect(res.body.success).toBe(true);
});

it("should fail if address not found", async () => {
  const res = await request(app)
    .get("/api/address/getAddress")
    .set("Cookie", [`token=${token}`]);

  expect(res.statusCode).toBe(404);
});

it("should update address", async () => {
  address = await AddressModel.create({
    user: user._id,
    fullName: "Goku",
    phone: "9999999999",
    addressLine1: "Khar",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400001"
  });

  const res = await request(app)
    .patch(`/api/address/updateAddress/${address._id}`)
    .set("Cookie", [`token=${token}`])
    .send({
      city: "Delhi"
    });

  expect(res.statusCode).toBe(200);
  expect(res.body.success).toBe(true);
});


it("should fail update by another user", async () => {
  address = await AddressModel.create({
    user: user._id,
    fullName: "Goku",
    phone: "9999999999",
    addressLine1: "Khar",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400001"
  });

  const user2 = await userModel.create({
    username: `user2${Date.now()}`,
    email: `user2${Date.now()}@gmail.com`,
    password: "12345",
    role: "user"
  });

  const token2 = jwt.sign(
    {
      id: user2._id,
      role: "user"
    },
    process.env.JWT_SECRET
  );

  const res = await request(app)
    .patch(`/api/address/updateAddress/${address._id}`)
    .set("Cookie", [`token=${token2}`])
    .send({
      city: "Delhi"
    });

  expect(res.statusCode).toBe(403);
});

it("should delete address", async () => {
  address = await AddressModel.create({
    user: user._id,
    fullName: "Goku",
    phone: "9999999999",
    addressLine1: "Khar",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400001"
  });

  const res = await request(app)
    .delete(`/api/address/deleteAddress/${address._id}`)
    .set("Cookie", [`token=${token}`]);

  expect(res.statusCode).toBe(200);
  expect(res.body.success).toBe(true);
});


it("should fail delete by another user", async () => {
  address = await AddressModel.create({
    user: user._id,
    fullName: "Goku",
    phone: "9999999999",
    addressLine1: "Khar",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400001"
  });

  const user2 = await userModel.create({
    username: `user2${Date.now()}`,
    email: `user2${Date.now()}@gmail.com`,
    password: "12345",
    role: "user"
  });

  const token2 = jwt.sign(
    {
      id: user2._id,
      role: "user"
    },
    process.env.JWT_SECRET
  );

  const res = await request(app)
    .delete(`/api/address/deleteAddress/${address._id}`)
    .set("Cookie", [`token=${token2}`]);

  expect(res.statusCode).toBe(403);
});
})