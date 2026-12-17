/*
 * AI Tools Hub registry.
 * This is the only file you edit to add a tool to ai-tools.html.
 *
 * LIVE TOOL (shows in "Available now" with an Open Tool button and a live preview):
 *   {
 *     id: "my-tool",                  // unique, lowercase, no spaces (used in the URL: ai-tools.html#my-tool)
 *     status: "live",
 *     name: "My Tool",
 *     category: "Social Media",
 *     description: "One or two sentences about what it does.",
 *     tags: ["AI captions", "Scheduling"],
 *     logo: "images/tools/my-tool.svg",   // square image, 128x128 or larger
 *     image: "images/tools/my-tool-preview.webp",   // optional preview picture; shown on the card instead of the live iframe, and links to url
 *     url: "https://aitoolsgenerate.github.io/my-tool/",
 *     github: "https://github.com/aitoolsgenerate/my-tool",   // optional
 *     embed: true,                    // false = no preview here, Open Tool only
 *     note: "Optional hint shown under the preview."          // optional
 *   }
 *
 * COMING SOON (shows in "Coming soon", no button, nothing embedded):
 *   { id: "...", status: "soon", name: "...", category: "...", description: "..." }
 *
 * To launch a coming-soon tool: change status to "soon" -> "live" and add logo, url and embed.
 */
window.AI_TOOLS = [
  {
    id: "folio-cv",
    status: "live",
    name: "FolioCV",
    category: "Resume & CV",
    description: "AI resume and CV studio with live A4 templates, bullet point improvement, job tailoring and cover letter drafts.",
    logo: "images/tools/placeholder.svg",
    image: "images/tools/folio-cv-preview.webp",
    url: "https://aitoolsgenerate.github.io/folio-cv/",
    github: "https://github.com/aitoolsgenerate/folio-cv",
    embed: true
  },
  {
    id: "postpilot",
    status: "live",
    name: "PostPilot",
    category: "Social Media",
    description: "AI Facebook Page content and scheduling assistant. Create AI captions, apply brand templates, schedule organic posts and add clickable WhatsApp order links.",
    tags: ["AI captions", "Brand templates", "Scheduling", "WhatsApp links"],
    logo: "images/tools/postpilot.svg",
    image: "images/tools/postpilot-preview.webp",
    url: "https://aitoolsgenerate.github.io/post-pilot/",
    github: "https://github.com/aitoolsgenerate/post-pilot",
    embed: true,
    note: "Connecting a Facebook Page opens a sign-in pop-up. If your browser blocks it, allow pop-ups or use Open Full Tool."
  },

  {
    id: "code-biz-ai-studio",
    status: "live",
    name: "Coding for Kids",
    category: "Kids Coding",
    description: "Learn Python through fun 2D puzzle games with 7 step-by-step levels and a Python Explorer certificate.",
    tags: ["Python", "Games", "Certificate"],
    logo: "images/tools/placeholder.svg",
    image: "images/tools/code-biz-ai-studio-preview.webp",
    url: "https://aitoolsgenerate.github.io/code-biz-ai-studio/",
    embed: true
  },

  {
    id: "ai-python-learning-school",
    status: "live",
    name: "AI Python Learning School",
    category: "Learning",
    description: "Learn Python from beginner to advanced with interactive coding, real projects, AI and data science basics.",
    tags: ["Python", "Interactive coding", "AI", "Certificates"],
    logo: "images/tools/placeholder.svg",
    image: "images/tools/ai-python-learning-school-preview.webp",
    url: "https://aitoolsgenerate.github.io/ai-python-learning-school/",
    github: "https://github.com/aitoolsgenerate/ai-python-learning-school",
    embed: true
  },

  { id: "ai-image-generator", status: "soon", name: "AI Image Generator", category: "Design", description: "Turn a short prompt into images for posts, ads and product pages." },
  { id: "ai-facebook-ads-generator", status: "soon", name: "AI Facebook Ads Generator", category: "Advertising", description: "Write ad headlines, primary text and calls to action for Facebook campaigns." },
  { id: "ai-instagram-post-generator", status: "soon", name: "AI Instagram Post Generator", category: "Social Media", description: "Create Instagram captions and hashtag sets that match your brand." },
  { id: "ai-business-content-generator", status: "soon", name: "AI Business Content Generator", category: "Content", description: "Draft business posts, announcements and promotional copy in minutes." },
  { id: "ai-product-description-generator", status: "soon", name: "AI Product Description Generator", category: "E-Commerce", description: "Generate clear product titles and descriptions for Amazon, Shopify and Daraz." },
  { id: "ai-whatsapp-sales-assistant", status: "soon", name: "AI WhatsApp Sales Assistant", category: "Sales", description: "Prepare quick, polite replies and order messages for WhatsApp customers." }
];
