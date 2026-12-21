import Setting from "../models/Setting.js";

export const getStoreSettings = async () => {
  let settings = await Setting.findOne();

  if (!settings) {
    settings = await Setting.create({});
  }

  return settings;
};
