const path = require('path');

const HtmlWebpackPlugin = require('html-webpack-plugin');
const { entry, output, plugins, devServer } = require('../container/webpack.config');

const ModuleFederationPlugin = require('webpack').container.ModuleFederationPlugin;

module.exports = {
    entry: './src/index.js',
    output: {
        path: path.resolve(__dirname,'dist'),
        filename: '[main].bundle.js',
        clean: true
    },
    resolve: {
        extensions : ['.js', '.jsx'],
        alias: {
            '@': path.resolve(__dirname, 'src')
        }
    },
    module: {
        rules: [
            {
                test: /\.(?:js|jsx)$/,
                exclude: /node_modules/,
                use: {
                    loader: 'babel-loader',
                    options: {
                        presets: ['@babel/preset-env', '@babel/preset-react']
                    }
                }
            },
            {
                test: /\.css$/,
                use: ['style-loader', 'css-loader', 'postcss-loader']
            },
            {
                test: /\.(png|svg|jpg|jpeg|gif)$/,
                type: 'asset/resource'
            }
        ]
    },
    plugins: [
        new ModuleFederationPlugin({
            name: 'dashboard',
            filename: 'remoteEntry.js',
            exposes: {
              "./App":"./src/App.jsx"  
            },
            remotes: {
                'container': "MFHost@http://localhost:3000/remoteEntry.js"
            },
            shared: {
                react: { singleton: true, requiredVersion: "^19.1.0" ,eager: true}, // Use your actual version
                "react-dom": { singleton: true, requiredVersion: "^19.1.0",eager: true }
}
        }),
        new HtmlWebpackPlugin({
            template: './public/index.html',
            filename: 'index.html'
        }),
    ],
    devServer: {
        static: './dist',
        port: 3001,
        open: true,
        hot: true,
        historyApiFallback: true,
    },
    mode: 'development'
}