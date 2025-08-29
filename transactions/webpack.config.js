const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const { plugins, devServer } = require("../container/webpack.config");
const { runtime } = require("webpack");
const ModuleFederationPlugin =
  require("webpack").container.ModuleFederationPlugin;

module.exports = {
  entry: "./src/index.js",
  output: {
    filename: "[name].bundle.js",
    path: path.resolve(__dirname, "dist"),
    clean: true,
  },
  resolve: {
    extensions: [".js", ".jsx"],
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: "babel-loader",
          options: {
            presets: [
              "@babel/preset-env",
              ["@babel/preset-react", { runtime: "automatic" }],
            ],
          },
        },
      },
      {
        test: /\.css$/,
        use: ["style-loader", "css-loader"],
      },
      {
        test: /\.(png|svg|jpg|jpeg|gif)$/i,
        type: "asset/resource",
      },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: "./public/index.html",
      filename: "index.html",
    }),
    new ModuleFederationPlugin({
      name: "transactions",
      filename: "remoteEntry.js",
      exposes: {
        "./App": "./src/App.jsx",
      },
      remotes: {
        container: "MFHost@http://localhost:3000/remoteEntry.js",
      },

      shared: {
        react: { singleton: true, requiredVersion: "^19.1.0", eager: true }, // Use your actual version
        "react-dom": {
          singleton: true,
          requiredVersion: "^19.1.0",
          eager: true,
        },
      },
    }),
  ],
  devServer: {
    static: "./dist",
    port: 3003,
    open: true,
    hot: true,
    historyApiFallback: true,
  },
  mode: "development",
};
