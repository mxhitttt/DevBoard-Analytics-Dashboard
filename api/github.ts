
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
    const token = process.env.GITHUB_TOKEN?.trim();

    if (!token) {
      return res.status(500).json({
        message: "GitHub API token is not configured.",
      });
    }

    const requestUrl = new URL(
      req.url || "/",
      "https://devboard.local"
    );

    const githubPath = requestUrl.searchParams.get("githubPath");

    if (
      !githubPath ||
      githubPath.includes("..") ||
      githubPath.startsWith("/")
    ) {
      return res.status(400).json({
        message: "Invalid GitHub API path.",
      });
    }

    const targetUrl = new URL(
      `https://api.github.com/${githubPath}`
    );

    requestUrl.searchParams.forEach((value, key) => {
      if (key !== "githubPath") {
        targetUrl.searchParams.append(key, value);
      }
    });

    const response = await fetch(targetUrl.toString(), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": "DevBoard-GitHub-Dashboard",
      },
    });

    const data = await response.text();

    res.setHeader(
      "Content-Type",
      response.headers.get("content-type") || "application/json"
    );

    return res.status(response.status).send(data);
  } catch (error) {
    console.error("GitHub API Proxy Error:", error);

    return res.status(500).json({
      message: "Unable to connect to GitHub API.",
    });
  }
}
