import OrderModel from "../model/order.model.js"
import ProductModel from "../model/product.model.js"
import userModel from "../model/user.model.js"

async function dashboardSummary(req,res) {
    try{
          
          const totalUsers = await userModel.countDocuments()
         
          const totalProducts = await ProductModel.countDocuments()
          
          const totalOrders = await OrderModel.countDocuments()
         

          const revenueData = await OrderModel.aggregate([
            {
                $match : {
                    orderStatus : "DELIVERED"
                }
            },
            {
                $group: {
                    _id : null,
                    totalRevenue:{
                        $sum : "$totalAmount"
                    }
                }
            }
          ])
          const totalRevenue  = revenueData[0]?.totalRevenue || 0

          return res.status(200).json({
            success:true,
            message:"Dashboard Summary ",
            totalUsers,
            totalProducts,
            totalOrders,
            totalRevenue
          })


    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

async function getRecentOrders(req,res) {
     try{
           const recentOrders = await OrderModel.find()
                                                .sort({createdAt : -1})
                                                .limit(5)
                                                .populate("user", "name email")

          return res.status(200).json({
            success:true,
            message:"Order are",
            recentOrders
          }
          )
     }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        })
     }
}

async function topSellingProduct(req,res){
  try{
    const topProduct = await OrderModel.aggregate([
      {
        $unwind: "$items"
      },
      {
        $group: {
          _id: "$items.product",
          totalSold: {
            $sum: "$items.quantity"
          }
        }
      },
      {
        $sort: {
          totalSold: -1
        }
      },
      {
        $limit: 5
      },
      {
        $lookup: {
          from: "products",
          localField: "_id",
          foreignField: "_id",
          as: "product"
        }
      },
      {
        $unwind: "$product"
      },
      {
        $project: {
          _id: 0,
          productId: "$product._id",
          title: "$product.title",
          image: "$product.image",
          price: "$product.price",
          category: "$product.category",
          totalSold: 1
        }
      }
    ]);

    return res.status(200).json({
      success: true,
      message: "Top Selling Products",
      count: topProduct.length,
      topProduct
    });

  } catch(error){
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
}

async function getMonthlyRevenue(req,res) {
       
    try{
              const monthlyRevenue = await OrderModel.aggregate([
                {
                    $match:{
                        orderStatus : "DELIVERED"
                    }
                },
                {
                    $group:{
                        _id:{
                            month :{
                    $month : "$createdAt"
                },
                            year : {
                    $year : "$createdAt"
                },
                        },
                    revenue:{
                            $sum : "$totalAmount"
                        }
                    }
                },{
                    $sort :{
                        "_id.year": 1,
                        "_id.month": 1
                    }
                },{
                    $project:{
                        _id:0,
                        month : "$_id.month",
                        year : "$_id.year",
                        revenue:1
                    }
                }
              ])


              return res.status(200).json({
                success:true,
                message:"Monthly Revenue",
                count : monthlyRevenue.length,
                monthlyRevenue
              })
    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}


async function getLowStockProduct(req,res) {
            try{
                    const product = await ProductModel.find({
                        stock:{
                            $lte:5
                        }
                    }).select(
                        "title image price stock category"
                    )

                    return res.status(200).json({
                        success:true,
                        message:"Low Stock Product",
                        count : product.length,
                         product
                    })
            }catch(error){
                res.status(500).json({
                    success:false,
                    message:error.message
                })
            }
}


export {
    dashboardSummary,
    getRecentOrders,
    topSellingProduct,
    getMonthlyRevenue,
    getLowStockProduct
}