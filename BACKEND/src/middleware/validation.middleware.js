// const validate = (schema) => {
//   return (req, res, next) => {
//     console.log("BODY:", req.body);
//     const result = schema.safeParse(req.body);

//     if (!result.success) {
//       return res.status(400).json({
//         success: false,
//         message: "Validation Failed",
//         errors: result.error.issues.map((error) => ({
//           field: error.path.join("."),
//           message: error.message,
//         })),
//       });
//     }

//     req.body = result.data;

//     next();
//   };
// };

// export default validate;

const validate = (schema) => {
  return (req, res, next) => {
    // Parse JSON strings from multipart/form-data
    console.log("BODY BEFORE PARSE:", req.body);

    ["general", "order", "payment", "returns", "social", "seo"].forEach(
      (key) => {
        if (typeof req.body[key] === "string") {
          try {
            req.body[key] = JSON.parse(req.body[key]);
          } catch (error) {}
        }
      },
    );

    console.log("BODY AFTER PARSE:", req.body);

    const result = schema.safeParse(req.body);

    if (!result.success) {
      console.log(result.error.format());

      return res.status(400).json({
        success: false,
        message: "Validation Failed",
        errors: result.error.issues.map((error) => ({
          field: error.path.join("."),
          message: error.message,
        })),
      });
    }

    req.body = result.data;

    next();
  };
};

export default validate;
