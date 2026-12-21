import User from "../models/User.js";
import Product from "../models/Product.js";
import Order from "../models/Order.js";
import asyncHandler from "../utils/asyncHadler.js";

export const getDashboardStats = asyncHandler(async (req, res) => {

  const [
    totalUsers,
    totalProducts,
    totalOrders,
    deliveredOrders,
    pendingOrders,
    cancelledOrders,
  ] = await Promise.all([
    User.countDocuments(),
    Product.countDocuments(),
    Order.countDocuments(),

    Order.countDocuments({
      orderStatus: "DELIVERED",
    }),

    Order.countDocuments({
      orderStatus: {
        $in: [
          "PLACED",
          "PROCESSING",
          "SHIPPED",
          "OUT_FOR_DELIVERY",
        ],
      },
    }),

    Order.countDocuments({
      orderStatus: "CANCELLED",
    }),
  ]);

  const revenue = await Order.aggregate([
    {
      $match: {
        paymentStatus: {
          $in: ["PAID", "COD"],
        },
      },
    },

    {
      $group: {
        _id: null,

        totalRevenue: {
          $sum: "$totalPrice",
        },
      },
    },
  ]);

  return res.status(200).json({
    success: true,

    stats: {
      totalUsers,
      totalProducts,
      totalOrders,
      deliveredOrders,
      pendingOrders,
      cancelledOrders,

      totalRevenue:
        revenue[0]?.totalRevenue || 0,
    },
  });

});

export const getMonthlySales = asyncHandler(async (req, res) => {
  const currentYear = new Date().getFullYear();

  const sales = await Order.aggregate([
    {
      $match: {
        createdAt: {
          $gte: new Date(`${currentYear}-01-01`),
          $lte: new Date(`${currentYear}-12-31T23:59:59.999Z`),
        },
        paymentStatus: {
          $in: ["PAID", "COD"],
        },
      },
    },

    {
      $group: {
        _id: {
          month: {
            $month: "$createdAt",
          },
        },

        totalRevenue: {
          $sum: "$totalPrice",
        },

        totalOrders: {
          $sum: 1,
        },
      },
    },

    {
      $sort: {
        "_id.month": 1,
      },
    },
  ]);

  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const monthlyData = months.map((month, index) => {
    const found = sales.find(
      (item) => item._id.month === index + 1
    );

    return {
      month,
      revenue: found?.totalRevenue || 0,
      orders: found?.totalOrders || 0,
    };
  });

  return res.status(200).json({
    success: true,
    year: currentYear,
    monthlyData,
  });
});

export const getTopSellingProducts = asyncHandler(async (req, res) => {
  const topProducts = await Order.aggregate([
    // Ignore cancelled orders
    {
      $match: {
        orderStatus: {
          $ne: "CANCELLED",
        },
      },
    },

    // Split each orderItem into its own document
    {
      $unwind: "$orderItems",
    },

    // Group by product ID
    {
      $group: {
        _id: "$orderItems.product",

        name: {
          $first: "$orderItems.name",
        },

        image: {
          $first: "$orderItems.image",
        },

        totalSold: {
          $sum: "$orderItems.quantity",
        },

        revenue: {
          $sum: {
            $multiply: [
              "$orderItems.price",
              "$orderItems.quantity",
            ],
          },
        },
      },
    },

    // Highest selling first
    {
      $sort: {
        totalSold: -1,
      },
    },

    // Top 10
    {
      $limit: 10,
    },
  ]);

  return res.status(200).json({
    success: true,
    products: topProducts,
  });
});

export const getRecentOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find()
    .populate("user", "firstName lastName email")
    .select(
      "orderNumber totalPrice paymentMethod paymentStatus orderStatus createdAt user"
    )
    .sort({ createdAt: -1 })
    .limit(10);

  return res.status(200).json({
    success: true,
    orders,
  });
});

export const getLowStockProducts = asyncHandler(async (req, res) => {
  const threshold = Number(req.query.threshold) || 5;

  const products = await Product.find({
    isDeleted: false,
  }).select(
    "name images hasSize quantity sizes category brand"
  );

  const lowStockProducts = [];

  for (const product of products) {
    // Product without sizes
    if (!product.hasSizes) {
      if (product.stock <= threshold) {
        lowStockProducts.push({
          _id: product._id,
          name: product.name,
          image: product.images?.[0]?.url || "",
          stock: product.stock,
          type: "SINGLE",
        });
      }
      continue;
    }

    // Product with sizes
    for (const [size, value] of Object.entries(product.sizes || {})) {
      if (value.stock <= threshold) {
        lowStockProducts.push({
          _id: product._id,
          name: product.name,
          image: product.images?.[0]?.url || "",
          size,
          stock: value.stock,
          type: "SIZE",
        });
      }
    }
  }

  lowStockProducts.sort((a, b) => a.stock - b.stock);

  return res.status(200).json({
    success: true,
    threshold,
    total: lowStockProducts.length,
    products: lowStockProducts,
  });
});