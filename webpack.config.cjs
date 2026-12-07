const path = require("path");
const webpack = require("webpack");
const NodePolyfillPlugin = require("node-polyfill-webpack-plugin");

module.exports = {
  mode: "production",
  target: ["web", "es2020"],
  entry: "./src/gramjs-entry.js",
  output: {
    path: path.resolve(__dirname, "tg-username-generator"),
    filename: "gramjs.bundle.js",
    library: { name: "GramJS", type: "window" },
    clean: false,
  },
  resolve: { fallback: { fs: false, net: false } },
  plugins: [
    new NodePolyfillPlugin(),
    new webpack.ProvidePlugin({ Buffer: ["buffer", "Buffer"], process: "process/browser" }),
  ],
  performance: { hints: false },
};
