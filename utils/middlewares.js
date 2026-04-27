const endPointNotFound = (req, res) => {
  // TO DO: return 404 and not found message 
  return res.status(404).json({ code: 404, message: "not found" })
};

module.exports = {
  endPointNotFound,
};
