import Wallet from "../models/Wallet.js";
import WalletTransaction from "../models/WalletTransaction.js";

export const creditWallet = async ({
  userId,
  amount,
  description,
  orderId = null,
}) => {
  let wallet = await Wallet.findOne({
    user: userId,
  });

  if (!wallet) {
    wallet = await Wallet.create({
      user: userId,
    });
  }

  wallet.balance += amount;

  await wallet.save();

  await WalletTransaction.create({
    wallet: wallet._id,
    user: userId,
    order: orderId,
    type: "CREDIT",
    amount,
    description,
  });

  return wallet;
};


export const debitWallet = async ({
  userId,
  amount,
  description,
  orderId = null,
}) => {
  const wallet = await Wallet.findOne({
    user: userId,
  });

  if (!wallet) {
    throw new Error("Wallet not found.");
  }

  if (wallet.balance < amount) {
    throw new Error("Insufficient wallet balance.");
  }

  wallet.balance -= amount;

  await wallet.save();

  await WalletTransaction.create({
    wallet: wallet._id,
    user: userId,
    order: orderId,
    type: "DEBIT",
    amount,
    description,
  });

  return wallet;
};