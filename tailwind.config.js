/** @type {import('tailwindcss').Config} */
import iconsPlugin, { getIconCollections } from "@egoist/tailwindcss-icons";

export default {
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [
    iconsPlugin({
      // 确保正确加载mdi图标集
      collections: getIconCollections([
        "zmdi", //（Zondicons / Material Design by Zavoloklom）\
        "tabler", //（Tabler Icons）
        "bi", //（Bootstrap Icons）
        "mdi",//（Material Design Icons）
        'ant-design'// 加载ant-design图标集
      ]),
    }),
  ],
};
