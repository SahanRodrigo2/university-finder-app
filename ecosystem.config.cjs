module.exports = {
  apps: [
    {
      name: 'unifinder-backend',
      script: 'src/index.js',
      cwd: 'D:/Project/university-finder-app/backend',
      watch: false,
      autorestart: true,
      restart_delay: 2000,
      max_restarts: 10,
      env: {
        NODE_ENV: 'development',
      },
    },
    {
      name: 'unifinder-frontend',
      script: 'node_modules/vite/bin/vite.js',
      args: '--port 3000',
      cwd: 'D:/Project/university-finder-app/frontend',
      watch: false,
      autorestart: true,
      restart_delay: 2000,
      max_restarts: 10,
      env: {
        NODE_ENV: 'development',
      },
    },
  ],
};
