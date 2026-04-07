import type { NextConfig } from "next";
import createMDX from "@next/mdx";
const withMDX = createMDX({
  extension: /\.(md|mdx)$/, // 默认只支持mdx文件,如果想额外支持md文件编写次行代码。
});
const nextConfig: NextConfig = {
  reactCompiler: true,
  cacheComponents: true, // 启用缓存组件
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
};

export default withMDX(nextConfig);

// //next.config.ts
// import { PHASE_DEVELOPMENT_SERVER, PHASE_TYPE } from 'next/constants'
// export default (phase: PHASE_TYPE): NextConfig => {
//   const nextConfig: NextConfig = {
//      reactCompiler: false,
//   }
//   if (phase === PHASE_DEVELOPMENT_SERVER) {
//     nextConfig.reactCompiler = true // 开发环境使用reactCompiler
//   }
//   //if() 其他环境.....
//   return nextConfig
// }
