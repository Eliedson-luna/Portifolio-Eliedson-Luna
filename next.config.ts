import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/contatos/enviar-email",
        destination: "/contatos#mensagem",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
