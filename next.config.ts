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
