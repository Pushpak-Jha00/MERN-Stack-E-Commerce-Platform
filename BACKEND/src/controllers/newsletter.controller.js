import Newsletter from "../models/Newsletter.js";

import asyncHandler from "../utils/asyncHadler.js";

// Subscribe Newsletter

export const subscribeNewsletter = asyncHandler(async (req, res) => {
  const { email } = req.body;

  let subscriber = await Newsletter.findOne({ email });

  // Already Subscribed

  if (subscriber && subscriber.isSubscribed) {
    return res.status(400).json({
      success: false,
      message: "Email is already subscribed.",
    });
  }

  // Re-subscribe

  if (subscriber && !subscriber.isSubscribed) {
    subscriber.isSubscribed = true;
    subscriber.subscribedAt = new Date();
    subscriber.unsubscribedAt = null;

    await subscriber.save();

    return res.status(200).json({
      success: true,
      message: "Newsletter subscribed successfully.",
    });
  }

  // New Subscriber

  await Newsletter.create({
    email,
  });

  return res.status(201).json({
    success: true,
    message: "Newsletter subscribed successfully.",
  });
});

// Unsubscribe Newsletter

export const unsubscribeNewsletter = asyncHandler(async (req, res) => {
  const { email } = req.body;

  const subscriber = await Newsletter.findOne({ email });

  if (!subscriber || !subscriber.isSubscribed) {
    return res.status(404).json({
      success: false,
      message: "Subscriber not found.",
    });
  }

  subscriber.isSubscribed = false;
  subscriber.unsubscribedAt = new Date();

  await subscriber.save();

  return res.status(200).json({
    success: true,
    message: "Newsletter unsubscribed successfully.",
  });
});

// Get Subscribers (Admin)

export const getSubscribers = asyncHandler(async (req, res) => {
  const subscribers = await Newsletter.find().sort({
    createdAt: -1,
  });

  return res.status(200).json({
    success: true,
    count: subscribers.length,
    subscribers,
  });
});

// Delete Subscriber (Admin)

export const deleteSubscriber = asyncHandler(async (req, res) => {
  const subscriber = await Newsletter.findById(req.params.id);

  if (!subscriber) {
    return res.status(404).json({
      success: false,
      message: "Subscriber not found.",
    });
  }

  await subscriber.deleteOne();

  return res.status(200).json({
    success: true,
    message: "Subscriber deleted successfully.",
  });
});
