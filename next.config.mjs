/** @type {import('next').NextConfig} */

const securityHeaders = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "origin-when-cross-origin",
  },
  {
    key: "Cross-Origin-Opener-Policy",
    value: "same-origin",
  },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(self \"https://widget.knock-knockapp.com\"), geolocation=(), xr-spatial-tracking=*",
  },
  {
    key: "Content-Security-Policy",
    value:
      "default-src 'self'; " +
      // 🚀 FIX: Added https://static.scoreapp.com to script-src
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' http://localhost:8000 https://challenges.cloudflare.com https://va.vercel-scripts.com https://cdn.endorsal.io https://www.googletagmanager.com https://www.google-analytics.com https://www.clarity.ms https://*.clarity.ms https://static.scoreapp.com https://connect.facebook.net https://link.msgsndr.com https://api.knock-knockapp.com; " +
      "style-src 'self' 'unsafe-inline' https://cdn.endorsal.io https://fonts.googleapis.com; " +
      "img-src 'self' https://cms.bizgrow-holdings.com https://cdn.endorsal.io https://*.cloudfront.net https://www.google.com https://lh3.googleusercontent.com https://www.google-analytics.com https://*.google-analytics.com https://c.bing.com https://www.facebook.com data: blob:; " +
      "font-src 'self' https://fonts.gstatic.com data:; " +
      "media-src 'self' blob:; " +
      // 🚀 FIX: Added https://*.scoreapp.com to connect-src (for API/data fetching)
      "connect-src 'self' http://localhost:8000 ws://localhost:8000 https://cdn.endorsal.io https://*.endorsal.io https://va.vercel-scripts.com https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://*.clarity.ms https://*.supabase.co https://*.supabase.in wss://*.supabase.co wss://*.supabase.in https://c.bing.com https://*.scoreapp.com https://www.facebook.com https://api.knock-knockapp.com https://sessions.knock-knockapp.com https://communications.knock-knockapp.com https://ai.knock-knockapp.com; " +
      // 🚀 FIX: Added https://*.scoreapp.com to frame-src
      "frame-src 'self' https://www.google.com https://challenges.cloudflare.com https://*.scoreapp.com https://api.leadconnectorhq.com https://widget.knock-knockapp.com blob:; " +
      "base-uri 'self'; " +
      "form-action 'self';",
  },
];
const nextConfig = {
  trailingSlash: true,
  experimental: {
    inlineCss: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cms.bizgrow-holdings.com",
      },
      {
        protocol: "https",
        hostname: "cdn.endorsal.io",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com", // Google avatars ke liye zaroori hai
      },
      {
        protocol: "https",
        hostname: "*.cloudfront.net",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      // 🚀 Pinterest images support karne ke liye yeh add karein:
      {
        protocol: "https",
        hostname: "*.pinimg.com",
      },
    ],
  },

  // Redirects section
  async redirects() {
    return [
      {
        source: "/our-services/private-security-startup/",
        destination: "/private-security-startup/",
        permanent: true,
      },
       {
        source: "/uk-consultants-for-sia-acs-certification/",
        destination: "/prepare-for-sia-acs-certification/",
        permanent: true,
      },
      {
        source: "/our-services/internal-audit/",
        destination: "/internal-audit/",
        permanent: true,
      },
      {
        source: "/why-iso-9001-matters-for-uk-business-quality-and-growth/",
        destination: "/iso-9001-matters-for-uk-business/",
        permanent: true,
      },
      {
        source:
          "/top-security-companies-trusted-protection-for-every-business/",
        destination: "/top-security-companies/",
        permanent: true,
      },
      {
        source:
          "/is-your-security-business-losing-work-without-constructionline",
        destination: "/security-business-losing-work-without-constructionline",
        permanent: true,
      },
      {
        source: "/the-future-of-security-compliance-begins-with-cop-119/",
        destination: "/future-of-security-compliance-cop-119/",
        permanent: true,
      },
      {
        source: "/future-of-security-compliance/",
        destination: "/future-of-security-compliance-cop-119/",
        permanent: true,
      },
      {
        source: "/Pages/",
        destination: "/",
        permanent: true,
      },
      {
        source: "/en/",
        destination: "/",
        permanent: true,
      },
      {
        source: "/Content/",
        destination: "/",
        permanent: true,
      },
      {
        source: "/cgi-bin/",
        destination: "/",
        permanent: true,
      },
      {
        source: "/pages/index",
        destination: "/",
        permanent: true,
      },
      {
        source: "/PAGE/",
        destination: "/",
        permanent: true,
      },
      {
        source: "/main.html",
        destination: "/",
        permanent: true,
      },
      {
        source: "/background-checks-key-checks-employers-must-take/",
        destination: "/close-protection-officer-uk/",
        permanent: true,
      },
      {
        source: "/index.php",
        destination: "/",
        permanent: true,
      },
      {
        source:
          "/cop119-compliance-guide-for-uk-security-businesses-requirements-and-benefits/",
        destination: "/cop119-compliance-guide/",
        permanent: true,
      },
      {
        source: "/Page/",
        destination: "/",
        permanent: true,
      },
      {
        source: "/comments/feed/",
        destination: "/",
        permanent: true,
      },
      {
        source: "/shop/page/2",
        destination: "/",
        permanent: true,
      },
      {
        source: "/blog",
        destination: "/blogs/",
        permanent: true,
      },
      {
        source: "/shop/page/5",
        destination: "/",
        permanent: true,
      },
      {
        source: "/check-order/",
        destination: "/",
        permanent: true,
      },
      {
        source: "/product/procomil-spray",
        destination: "/",
        permanent: true,
      },
      {
        source: "/product-category/aphrodisiac",
        destination: "/",
        permanent: true,
      },
      {
        source: "/product/2h2d-black-gold",
        destination: "/",
        permanent: true,
      },
      {
        source: "/cart",
        destination: "/",
        permanent: true,
      },
      {
        source:
          "/the-importance-of-background-checks-protect-your-business-and-reputation/",
        destination:
          "/bs-7858-screening-and-vetting-standards-requirements-process/",
        permanent: true,
      },
      {
        source: "/what-is-integrated-management-system-ims/",
        destination: "/difference-between-iso-9001-iso-14001-and-iso45001/",
        permanent: true,
      },
      {
        source: "/what-is-integrated-",
        destination: "/what-is-a-sheq-management-system/",
        permanent: true,
      },
      {
        source: "/what-is-difference-",
        destination: "/difference-between-iso-9001-iso-14001-and-iso45001/",
        permanent: true,
      },
      {
        source:
          "/what-is-difference-between-iso-18001-ohsas-and-iso-450012018/",
        destination: "/difference-between-iso-9001-iso-14001-and-iso45001/",
        permanent: true,
      },
      {
        source: "/iso-9001-and-food-sector/",
        destination: "/who-really-qualifies-for-iso-9001-in-2026-in-the-uk/",
        permanent: true,
      },
      {
        source: "/product/kamagra-oral-jelly",
        destination: "/",
        permanent: true,
      },
      {
        source: "/product/vigrx-plus",
        destination: "/",
        permanent: true,
      },
      {
        source: "/product-category/:path*",
        destination: "/",
        permanent: true,
      },
      {
        source: "/product/:path*",
        destination: "/",
        permanent: true,
      },
      {
        source: "/shop/:path*",
        destination: "/",
        permanent: true,
      },
      {
        source: "/product-category/:path*",
        destination: "/",
        permanent: true,
      },
      {
        source: "/risk-assessment-and-hazard-identification-in-iso-45001/",
        destination: "/what-is-a-risk-assessment/",
        permanent: true,
      },
      {
        source: "/about",
        destination: "/about-us/",
        permanent: true,
      },
      {
        source: "/search/:path*",
        destination: "/",
        permanent: true,
      },
      {
        source: "/tag/:path*",
        destination: "/",
        permanent: true,
      },
      {
        source: "/category/:path*",
        destination: "/",
        permanent: true,
      },
      {
        source: "/wp-:path(.*)",
        destination: "/",
        permanent: true,
      },
      {
        source: "/items:path(.*)",
        destination: "/",
        permanent: true,
      },

      {
        source: "/favicon.ico",
        destination: "/",
        permanent: true,
      },
      {
        source: "/nasdu/",
        destination: "/our-services/nasdu/",
        permanent: true,
      },
      {
        source: "/smas-accreditation/",
        destination: "/our-services/smas-accreditation/",
        permanent: true,
      },
      {
        source: "/our-services/internal-audit/",
        destination: "/internal-audit/",
        permanent: true,
      },
      {
        source:
          "/the-business-benefits-of-becoming-an-sia-approved-contractor/",
        destination:
          "/business-benefits-of-becoming-an-sia-approved-contractor/",
        permanent: true,
      },
      {
        source: "/compliance-consultancies/bs7858-screening-vetting/",
        destination: "/bs7858-screening-vetting/",
        permanent: true,
      },
      {
        source: "/compliance-consultancies/iso-14001/",
        destination: "/our-services/iso-14001/",
        permanent: true,
      },
      {
        source: "/compliance-consultancies/chas-scheme/",
        destination: "/our-services/chas-scheme/",
        permanent: true,
      },
      {
        source: "/constructionline/",
        destination: "/our-services/constructionline/",
        permanent: true,
      },
      {
        source:
          "/everything-you-need-to-know-about-getting-acs-approval-from-the-sia/",
        destination: "/getting-acs-approval-from-the-sia/",
        permanent: true,
      },

      {
        source: "/web-and-digital-marketing-solutions/",
        destination: "/",
        permanent: true,
      },
      {
        source: "/compliance-consultancies/internal-audit/",
        destination: "/internal-audit/",
        permanent: true,
      },
      {
        source:
          "/how-cop-119-helps-security-businesses-maintain-high-standards-in-the-uk/",
        destination:
          "/cop-119-helps-security-businesses-maintain-high-standards/",
        permanent: true,
      },
      {
        source: "/compliance-consultancies/bs-10800/",
        destination: "/our-services/bs-10800/",
        permanent: true,
      },
      {
        source: "/cyber-essentials/",
        destination: "/our-services/cyber-essentials/",
        permanent: true,
      },
      {
        source:
          "/the-complete-guide-to-acs-accreditation-for-security-businesses-in-the-uk/",
        destination: "/acs-accreditation-for-security-businesses/",
        permanent: true,
      },
      {
        source: "/smas/",
        destination: "/our-services/smas-accreditation/",
        permanent: true,
      },
      {
        source: "/careers/",
        destination: "/",
        permanent: true,
      },
      {
        source:
          "/the-role-of-iso-14001-environmental-management-system-in-chemical-industries/",
        destination: "/clauses-of-iso-14001/",
        permanent: true,
      },
      {
        source:
          "/sheq-management-system-safety-health-environment-and-quality-explained",
        destination: "/what-is-a-sheq-management-system/",
        permanent: true,
      },
      {
        source: "/refund-policy/",
        destination: "/terms-and-conditions/",
        permanent: true,
      },
      {
        source: "/refund_returns/",
        destination: "/terms-and-conditions/",
        permanent: true,
      },
      {
        source: "/2022/1/",
        destination: "/",
        permanent: true,
      },

      {
        source: "/why-iso-9001-matters-for-uk-business-quality-and-growth",
        destination: "/iso-9001-matters-for-uk-business/",
        permanent: true,
      },
      {
        source: "/could-iso-45001-enhance-workplace-safety-and-compliance",
        destination: "/could-iso-45001-enhance-workplace-safety/",
        permanent: true,
      },
      {
        source:
          "/how-bizgrow-holdings-helps-security-companies-win-contracts-in-the-uk/",
        destination: "/bizgrow-holdings-helps-security-companies/",
        permanent: true,
      },

      {
        source:
          "/is-your-security-business-losing-work-without-constructionline/",
        destination: "/security-business-losing-work-without-constructionline/",
        permanent: true,
      },
      {
        source:
          "/cop119-compliance-guide-for-uk-security-businesses-requirements-and-benefits/",
        destination: "/cop119-compliance-guide/",
        permanent: true,
      },
      {
        source:
          "/understanding-iso-14001-standard-structure-principles-requirements/",
        destination: "/understanding-iso-14001/",
        permanent: true,
      },
      {
        source: "/how-to-apply-for-an-sia-licence-in-the-uk/",
        destination: "/sia-licence-in-the-uk/",
        permanent: true,
      },
      {
        source: "/top-cyber-security-consultancy-companies-in-london/",
        destination: "/cyber-security-consultancy/",
        permanent: true,
      },

      {
        source: "/why-clients-trust-iso-14001-certified-suppliers-in-the-uk/",
        destination: "/why-clients-trust-iso-14001-certified/",
        permanent: true,
      },
      {
        source:
          "/cop119-compliance-guide-for-uk-security-businesses-requirements-and-benefits/",
        destination: "/cop119-compliance-guide/",
        permanent: true,
      },
      {
        source:
          "/what-is-safe-contractor-accreditation-and-why-is-it-important/",
        destination: "/what-is-safe-contractor-accreditation/",
        permanent: true,
      },

      {
        source: "/terms/",
        destination: "/terms-and-conditions/",
        permanent: true,
      },
      {
        source: "/iso-14001-requirements/",
        destination: "/our-services/iso-14001/",
        permanent: true,
      },
      { source: "/contact/", destination: "/contact-us/", permanent: true },
      {
        source:
          "/could-iso-45001-be-the-solution-for-enhanced-workplace-safety-and-regulatory-compliance/",
        destination:
          "/could-iso-45001-enhance-workplace-safety-and-compliance/",
        permanent: true,
      },
      {
        source: "/category/cop-119/",
        destination: "/blogs/category/cop-119/",
        permanent: true,
      },
      {
        source: "/the-future-of-security-compliance-begins-with-cop-119/",
        destination: "/future-of-security-compliance/",
        permanent: true,
      },
      {
        source: "/compliance-consultancies/internal-audit/",
        destination: "/internal-audit/",
        permanent: true,
      },
      {
        source: "/web-and-digital-marketing-solutions/",
        destination: "/",
        permanent: true,
      },
      {
        source:
          "/constructionline-rejections-the-top-mistakes-uk-contractors-keep-repeating/",
        destination: "/constructionline-rejections-uk-contractors-repeat/",
        permanent: true,
      },
      {
        source:
          "/the-complete-guide-to-acs-accreditation-for-security-businesses-in-the-uk/",
        destination: "/acs-accreditation-for-security-businesses/",
        permanent: true,
      },
      {
        source:
          "/is-iso-45001-the-essential-solution-for-enhanced-workplace-safety-and-compliance/",
        destination:
          "/could-iso-45001-enhance-workplace-safety-and-compliance/",
        permanent: true,
      },
      {
        source:
          "/how-internal-audits-strengthen-compliance-and-operational-efficiency/",
        destination: "/how-do-internal-audits-enhance-compliance-efficiency/",
        permanent: true,
      },
      {
        source: "/compliance-consultancies/iso-45001/",
        destination: "/our-services/iso-45001/",
        permanent: true,
      },
      {
        source:
          "/the-key-business-advantages-of-achieving-chas-accreditation-in-the-uk/",
        destination: "/benefits-of-achieving-chas-accreditation/",
        permanent: true,
      },
      {
        source: "/compliance-consultancies/sia-acs/",
        destination: "/our-services/sia-acs/",
        permanent: true,
      },
      {
        source:
          "/the-business-benefits-of-becoming-an-sia-approved-contractor/",
        destination:
          "/business-benefits-of-becoming-an-sia-approved-contractor/",
        permanent: true,
      },
      {
        source: "/our-services/constructionline/compliance-consultancies/",
        destination: "/our-services/constructionline/",
        permanent: true,
      },
      {
        source: "/interal-audit/",
        destination: "/internal-audit/",
        permanent: true,
      },
      {
        source: "/compliance-consultancies/bs7858-screening-vetting/",
        destination: "/our-services/bs7858-screening-vetting/",
        permanent: true,
      },
      {
        source: "/compliance-consultancies/iso-14001/",
        destination: "/our-services/iso-14001/",
        permanent: true,
      },
      {
        source: "/compliance-consultancies/iso-9001/",
        destination: "/our-services/iso-9001/",
        permanent: true,
      },
      {
        source: "/constructionline/",
        destination: "/our-services/constructionline/",
        permanent: true,
      },
      {
        source:
          "/bs-7858-the-complete-guide-to-security-screening-vetting-in-the-uk/",
        destination: "/bs-7858-the-complete-guide/",
        permanent: true,
      },
      {
        source:
          "/chas-accreditation-the-smart-route-to-safer-and-more-credible-business-operations/",
        destination:
          "/chas-accreditation-a-smart-way-to-safer-business-operations/",
        permanent: true,
      },
      {
        source: "/nasdu/",
        destination: "/our-services/nasdu/",
        permanent: true,
      },
      {
        source: "/smas-accreditation/",
        destination: "/our-services/smas-accreditation/",
        permanent: true,
      },
      {
        source: "/compliance-consultancies/chas-scheme/",
        destination: "/our-services/chas-scheme/",
        permanent: true,
      },
      {
        source: "/cyber-essentials/",
        destination: "/our-services/cyber-essentials/",
        permanent: true,
      },
      {
        source:
          "/how-cop-119-helps-security-businesses-maintain-high-standards-in-the-uk/",
        destination:
          "/cop-119-helps-security-businesses-maintain-high-standards/",
        permanent: true,
      },
      {
        source: "/compliance-consultancies/cop-119-labour-provision/",
        destination: "/our-services/cop-119-labour-provision/",
        permanent: true,
      },
      {
        source: "/compliance-consultancies/safe-contractor/",
        destination: "/our-services/safe-contractor/",
        permanent: true,
      },
      { source: "/careers/", destination: "/contact-us/", permanent: true },
      {
        source: "/category/iso-certification/",
        destination: "/our-services/iso-9001/",
        permanent: true,
      },
      {
        source:
          "/the-role-of-iso-14001-environmental-management-system-in-chemical-industries/",
        destination: "/iso-14001-consulting-services/",
        permanent: true,
      },
      {
        source:
          "/sheq-management-system-safety-health-environment-and-quality-explained/",
        destination: "/sheq-management-system-explained/",
        permanent: true,
      },
      { source: "/home/", destination: "/", permanent: true },
      {
        source: "/privacy-policy-bizgrow-holdings-ltd/",
        destination: "/privacy-policy/",
        permanent: true,
      },
      {
        source: "/iso-certification/",
        destination: "/our-services/iso-9001/",
        permanent: true,
      },
      {
        source:
          "/without-safecontractor-accreditation-your-business-is-invisible-to-uk-buyers/",
        destination:
          "/without-safecontractor-your-business-is-invisible-to-uk-buyers/",
        permanent: true,
      },
    ];
  },
  // Security headers ko apply karne ke liye function
  async headers() {
    return [
      {
        source: "/:path*", // Tamam paths ke liye
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
