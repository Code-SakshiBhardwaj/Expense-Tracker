const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const ModuleFederationPlugin = require('webpack').container.ModuleFederationPlugin;

module.exports = {
    entry: './src/index.tsx',
    output: {
        path: path.resolve(__dirname,'dist'),
        filename: '[name].bundle.js',
        clean: true,
    },
    resolve: {
        extensions: ['.ts','.tsx','.js'],
    },
    module: {
      rules: [
        {
            test: /\.tsx?$/,
            use: 'ts-loader',
            exclude: /node_modules/,
        },
        {
            test:/\.css$/,
            use: ['style-loader','css-loader'],
        },
        {
            test: /\.(png|svg|jpg|jpeg|gif)$/i,
            type: 'asset/resource'
        },
      ], 
    },
    plugins: [
        new ModuleFederationPlugin({
            name: 'budget',
            filename: 'remoteEntry.js',
            exposes: {
                './App':'/src/App.tsx'
            },
            shared: {
                react: { singleton: true, requiredVersion: "^19.1.0" ,eager: true}, // Use your actual version
                "react-dom": { singleton: true, requiredVersion: "^19.1.0",eager: true }
}
        }),
        new HtmlWebpackPlugin({
            template: './public/index.html',
        }),
    ],
    devServer: {
        static: './dist',
        port: 3002,
        open: true,
        hot: true,
        historyApiFallback: true,
    },
    mode: 'development'
};