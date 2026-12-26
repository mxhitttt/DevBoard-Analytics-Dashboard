
declare const process: {
  env: {
    GITHUB_TOKEN?: string;
  };
};

export default async function handler(req: any, res: any) {
  // Only allow GET requests
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");

    return res.status(405).json({
      message: "Method not allowed",
    });
  }

  try {
    // Read GitHub token from Vercel environment variables
    const token = process.env.GITHUB_TOKEN?.trim();

    if (!token) {
      return res.status(500).json({
        message: "GitHub API token is not configured.",
      });
    }

    // Read incoming request URL
    const requestUrl = new URL(
      req.url || "/",
      "https://devboard.local"
    );

    // Remove our local API prefix
    const githubPath = requestUrl.pathname.replace(
      /^\/api\/github/,
      ""
    );

    // Validate requested GitHub API path
    if (
      !githubPath ||
      githubPath === "/" ||
      githubPath.includes("..") ||
      !githubPath.startsWith("/")
    ) {
      return res.status(400).json({
        message: "Invalid GitHub API path.",
      });
    }

    // Build official GitHub API URL
    const targetUrl = new URL(
      `https://api.github.com${githubPath}`
    );

    // Preserve query parameters
    targetUrl.search = requestUrl.search;

    // Send request to GitHub
    const response = await fetch(targetUrl.toString(), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": "DevBoard-GitHub-Dashboard",
      },
    });

    // Read GitHub response
    const data = await response.text();

    // Forward response content type
    res.setHeader(
      "Content-Type",
      response.headers.get("content-type") ||
        "application/json"
    );

    // Forward GitHub rate limit headers
    const rateLimitHeaders = [
      "x-ratelimit-limit",
      "x-ratelimit-remaining",
      "x-ratelimit-reset",
      "x-ratelimit-resource",
    ];

    rateLimitHeaders.forEach((header) => {
      const value = response.headers.get(header);

      if (value) {
        res.setHeader(header, value);
      }
    });

    // Return GitHub response with original status
    return res.status(response.status).send(data);
  } catch (error) {
    console.error("GitHub API Proxy Error:", error);

    return res.status(500).json({
      message: "Unable to connect to GitHub API.",
    });
  }
}
