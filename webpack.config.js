const path = require('path'); // Работа с путями 
const HtmlWebpackPlugin = require('html-webpack-plugin'); // Генерация HTML из Pug  
const MiniCssExtractPlugin = require('mini-css-extract-plugin'); // Извлечение CSS в отдельные файлы  
const webpack = require('webpack'); // Для ProvidePlugin (jQuery)

module.exports = {
  mode: 'production',
  entry: path.resolve(__dirname, 'src', 'index.js'),
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: '[name].js',
    clean: true,
  },
  module: {
    rules: [
      // Pug
      {
        test: /\.pug$/,
        use: [
          {
            loader: 'pug-loader',
            options: {
              pretty: true, // Форматирование HTML (только для dev)
            },
          },
        ],
      },
      //SCSS
      {
        test: /\.s[ac]ss$/i,
        use: [
          MiniCssExtractPlugin.loader,
          'css-loader',
          {
            loader: 'postcss-loader',
            options: {
              postcssOptions: {
                plugins: [['autoprefixer']],
              },
            },
          },
          'sass-loader',
        ],
      },
      //Изображения
      {
        test: /\.(png|svg|jpg|jpeg|gif)$/i,
        type: 'asset/resource',
      },
      //Шрифты
      {  
        test: /\.(woff|woff2|eot|ttf|otf)$/,  
        type: 'asset/resource', 
      },  
    ],
  },
  plugins: [
    // Генерация HTML из Pug
    new HtmlWebpackPlugin({
      template: './src/index.pug',
      filename: 'index.html',
    }),
    // Извлечение CSS в отдельные файлы
    new MiniCssExtractPlugin({
      filename: 'css/[name].[contenthash].css',
    }),
    // Глобальное подключение jQuery
    new webpack.ProvidePlugin({
      $: 'jquery',
      jQuery: 'jquery',
    }),
  ],
}

