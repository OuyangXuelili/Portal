const path = require('path');

module.exports = function override(config, env) {
  // Fix for allowedHosts issue
  if (env === 'development') {
    config.devServer = {
      ...config.devServer,
      allowedHosts: 'all',
    };
  }
  
  return config;
}; 