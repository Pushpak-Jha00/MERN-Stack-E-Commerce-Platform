import Wallet from "../models/Wallet.js";
import asyncHandler from "../utils/asyncHadler.js";
import WalletTransaction from "../models/WalletTransaction.js";

export const getWallet = asyncHandler(async (req, res) => {
  let wallet = await Wallet.findOne({
    user: req.user._id,
  });

  if (!wallet) {
    wallet = await Wallet.create({
      user: req.user._id,
    });
  }

  return res.status(200).json({
    success: true,
    wallet,
  });
});


export const getWalletTransactions = asyncHandler(
  async (req, res) => {
    const wallet = await Wallet.findOne({
      user: req.user._id,
    });

    if (!wallet) {
      return res.status(200).json({
        success: true,
        transactions: [],
      });
    }

    const transactions =
      await WalletTransaction.find({
        wallet: wallet._id,
      })
        .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      transactions,
    });
  }
);