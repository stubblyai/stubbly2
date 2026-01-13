/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config, { isServer, webpack }) => {
    // Suppress webpack cache warnings
    const originalWarn = config.infrastructureLogging?.level;
    
    // Override webpack's warning filter to suppress cache warnings
    if (config.infrastructureLogging) {
      config.infrastructureLogging.level = 'error';
    } else {
      config.infrastructureLogging = {
        level: 'error',
      };
    }

    // Alternative: Use memory cache instead of filesystem cache to avoid snapshot issues
    if (!isServer && config.cache) {
      // Keep existing cache but adjust to avoid snapshot warnings
      const originalCache = config.cache;
      if (originalCache && typeof originalCache === 'object' && originalCache.type === 'filesystem') {
        // Modify cache to be less strict about snapshots
        config.cache = {
          ...originalCache,
          compression: 'gzip',
        };
      }
    }

    return config;
  },
  // Suppress build warnings in output
  logging: {
    fetches: {
      fullUrl: false,
    },
  },
};

export default nextConfig;

