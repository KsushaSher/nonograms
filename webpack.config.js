const path = require("path");

module.exports = {
  entry: "./christmas-shop/src/js/index.js",
  output: {
    filename: "main.js",
    path: path.resolve(__dirname, "christmas-shop/dist"),
  },
  devtool: "source-map",
};
