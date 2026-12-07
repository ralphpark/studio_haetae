import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 홈 폴더에도 package-lock.json 이 있어서 루트를 이 프로젝트로 못박는다 (안 그러면 홈 전체를 훑느라 개발 서버가 멈춤)
  turbopack: { root: __dirname },
};

export default nextConfig;
