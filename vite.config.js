import { resolve } from 'path'
import vue from '@vitejs/plugin-vue'

export default {
    define: {
        __APP_VERSION__: JSON.stringify(process.env.npm_package_version),
    },
    plugins: [vue()],
    resolve: {
        alias: {
            '@': resolve(import.meta.dirname, './src'),
        }
    }
}
