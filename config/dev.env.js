'use strict'
const merge = require('webpack-merge')
const prodEnv = require('./prod.env')
module.exports = merge(prodEnv, {
  NODE_ENV: '"development"',
 API_ROOT: '"https://mapi.mygirlslove.vip/"',
  URL_PATH: '"mapi/index.php"'  // JAVA

})
