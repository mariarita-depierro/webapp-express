function notFound(req, res, next) {
  res.status(404).json({
    status: 404,
    error: "API endpoint Not Found",
  });
}

export default notFound;
