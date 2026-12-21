const fields = ["sizes", "colors", "replacement", "tags"];

const parseJson = (req, res, next) => {
  try {
    console.log(req.body);
    fields.forEach((field) => {
      if (req.body[field]) {
        req.body[field] = JSON.parse(req.body[field]);
      }
    });

    next();
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON data",
    });
  }
};

export default parseJson;
