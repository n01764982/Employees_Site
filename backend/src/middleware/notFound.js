const notFound = (req, res, next) => {
  res.status(404).json({
    type: "error",
    message: "Resource not found"
  });

};

export default notFound;
  