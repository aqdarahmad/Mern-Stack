
const path = require('path')
module.exports = {
  entry: './src/main.js',
  module:{
    rules:[
      {
        test:/\.css$/,
        use:["style-loader","css-loader"], 
      },
      {
        
      }
    ]
  },
  devServer: {
    static:{
        directory:path.join(__dirname,'public')
    },
    compress:true,
    port:3001

  },
  output: {
    path: path.resolve(__dirname, 'build'),
    filename: 'bundle.js',
  },

}