import swaggerJsDoc from "swagger-jsdoc";

const options = {
    definition : {
        openapi : "3.0.0",
        info:{
            title : "ECommerce API",
            version : "1.0.0",
            description : "ECommerce Backend APIs"
        },
        servers : [
            {
                url : "http://localhost:3000"
            }
        ],
        tags:[
            {name:"Auth"},
             {name:"Products"},
              {name:"Cart"},
               {name:"Orders"},
                {name:"Wishlist"},
                 {name:"Reviews"},
                  {name:"Coupons"},
                   {name:"Payments"},
                    {name:"Dashboard"},
            
        ]
    },
    apis: ["./src/routes/*.js"]
};

const swaggerSpec = swaggerJsDoc(options);

export default swaggerSpec;