/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Portfolio-Source", value: "Vivek Nigam - https://viveknigam.co.in" },
        { key: "TDM-Reservation", value: "1" },
        { key: "Content-Signal", value: "search=yes, ai-input=no, ai-train=no" },
      ],
    }]
  },
}

export default nextConfig
