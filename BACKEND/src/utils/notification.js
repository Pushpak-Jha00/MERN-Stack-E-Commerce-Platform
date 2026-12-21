import Notification from "../models/Notification.js";

export const createNotification = async ({
  recipient,
  title,
  message,
  type = "SYSTEM",
  relatedOrder = null,
}) => {
  return await Notification.create({
    recipient,
    title,
    message,
    type,
    relatedOrder,
  });
};
