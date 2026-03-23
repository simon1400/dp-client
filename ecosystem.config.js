module.exports = {
  apps: [
    {
      name: "portfolio",
      script: ".next/standalone/server.js",
      cwd: "./",
      env: {
        NODE_ENV: "production",
        PORT: 3000,
        HOSTNAME: "0.0.0.0",
      },
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: "512M",
    },
  ],
};
