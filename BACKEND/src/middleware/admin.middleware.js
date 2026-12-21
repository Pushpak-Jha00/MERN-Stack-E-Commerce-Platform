import { ROLES } from "../constants/roles.js";

const superAdmin = (req, res, next) => {

  if (req.user.role !== ROLES.SUPER_ADMIN) {

    return res.status(403).json({

      success: false,

      message: "Access Denied"

    });

  }

  next();

};

export default superAdmin;