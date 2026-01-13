import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig(({ mode }) => {
  // 加载 .env 文件（基于当前 mode）
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [vue(),
      
    ],
    resolve: {
      alias: {
        '@': resolve(__dirname, './src'),
         'jquery': 'jquery/dist/jquery.min.js'

      }
    },
    optimizeDeps: {
      include: ['jquery']
    },
    build: {
      rollupOptions: {
        external: ['jquery'],
        output: {
          globals: {
            jquery: '$'
          }
        }
      }
    },
    server: {
      host: '0.0.0.0',
      port: 5173,
      open: true,
      proxy: {
        '/proxy-api': {
          target: env.VITE_APP_API_URL, // ✅ 正确方式
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/proxy-api/, '')
        }
      }
    },

  }
})
