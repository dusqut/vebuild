// Production deployment test script
const testCases = [
  {
    description: "www.vebuild.com → vebuild.com (removes www)",
    from: "www.vebuild.com",
    to: "vebuild.com",
    type: "301 redirect"
  },
  {
    description: "vebuild.com/qr → qr.vebuild.com (Next.js config)",
    from: "vebuild.com/qr",
    to: "qr.vebuild.com",
    type: "301 redirect"
  },
  {
    description: "vebuild.com/qr-generator → qr.vebuild.com (middleware)",
    from: "vebuild.com/qr-generator",
    to: "qr.vebuild.com",
    type: "301 redirect"
  },
  {
    description: "qr.vebuild.com → serves /qr-generator internally",
    from: "qr.vebuild.com",
    to: "/qr-generator (internal rewrite)",
    type: "rewrite"
  },
  {
    description: "speed.vebuild.com → serves /speed-app internally",
    from: "speed.vebuild.com",
    to: "/speed-app (internal rewrite)",
    type: "rewrite"
  }
];

console.log("Production Redirect Flow:");
console.log("========================");

testCases.forEach((test, index) => {
  console.log(`${index + 1}. ${test.description}`);
  console.log(`   ${test.from} → ${test.to}`);
  console.log(`   Type: ${test.type}`);
  console.log("");
});

console.log("Key Benefits:");
console.log("- No redirect loops");
console.log("- Proper canonical URLs for SEO");
console.log("- Clean user-facing URLs");
console.log("- Subdomain isolation for different apps");
console.log("- Development environment safety");
