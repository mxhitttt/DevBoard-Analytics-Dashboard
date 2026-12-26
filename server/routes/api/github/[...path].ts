
declare const process: {
  env: {
    GITHUB_TOKEN?: string;
  };
};

export default async function handler(req: any, res: any) {
  if (req.method !== "GET") {
    return res.status(405).json({
      message: "Method not allowed",
    });
  }

  try {
    const requestUrl = new URL(
      req.url || "/",
      "https://devboard.local"
    );

    const githubPath = requestUrl.pathname.replace(
      /^\/api\/github/,
      ""
    );

    if (!githubPath || githubPath === "/" || githubPath.includes("..")) {
      return res.status(400).json({
        message: "Invalid GitHub API path",
      });
    }

    const targetUrl = new URL(
      `https://api.github.com${githubPath}`
    );

    targetUrl.search = requestUrl.search;

    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "DevBoard-GitHub-Dashboard",
    };

    const token = process.env.GITHUB_TOKEN;

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(targetUrl.toString(), {
      method: "GET",
      headers,
    });

    const data = await response.text();

    res.setHeader(
      "Content-Type",
      response.headers.get("content-type") || "application/json"
    );

    [
      "x-ratelimit-limit",
      "x-ratelimit-remaining",
      "x-ratelimit-reset",
      "x-ratelimit-resource",
    ].forEach((header) => {
      const value = response.headers.get(header);

      if (value) {
        res.setHeader(header, value);
      }
    });

    return res.status(response.status).send(data);
  } catch (error) {
    console.error("GitHub API Proxy Error:", error);

    return res.status(500).json({
      message: "Unable to connect to GitHub API",
    });
  }
}
