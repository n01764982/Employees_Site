const errorHandler = (err, req, res, next) => {
  console.error("Error:", err.message);

  res.status(err.status || 500).json({
    type: "error",
    message: err.message || "Something went wrong"
  });
};

export default errorHandler;