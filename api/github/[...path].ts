
import { defineHandler } from "nitro";

declare const process: {
  env: {
    GITHUB_TOKEN?: string;
  };
};

export default defineHandler(async (event) => {
  if (event.req.method !== "GET") {
    return Response.json(
      {
        message: "Method not allowed",
      },
      {
        status: 405,
      }
    );
  }

  try {
    // Get GitHub API path from Nitro route parameters.
    const routePath = event.context.params?.path;

    // Fallback: extract path directly from request URL.
    const fallbackPath = event.url.pathname.replace(
      /^\/api\/github\/?/,
      ""
    );

    const path = (
      typeof routePath === "string" && routePath.length > 0
        ? routePath
        : fallbackPath
    ).replace(/^\/+/, "");

    // Validate the requested path.
    let decodedPath: string;

    try {
      decodedPath = decodeURIComponent(path);
    } catch {
      return Response.json(
        {
          message: "Invalid GitHub API path",
        },
        {
          status: 400,
        }
      );
    }

    if (
      !path ||
      decodedPath.split("/").some(
        (segment) => segment === "." || segment === ".."
      )
    ) {
      return Response.json(
        {
          message: "Invalid GitHub API path",
        },
        {
          status: 400,
        }
      );
    }

    // Build GitHub API URL.
    const targetUrl = new URL(
      path,
      "https://api.github.com/"
    );

    if (targetUrl.origin !== "https://api.github.com") {
      return Response.json(
        {
          message: "Invalid GitHub API destination",
        },
        {
          status: 400,
        }
      );
    }

    // Preserve original query parameters.
    targetUrl.search = event.url.search;

    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "DevBoard-GitHub-Dashboard",
    };

    // Read token from server environment.
    const token = process.env.GITHUB_TOKEN;

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    // Request real data from GitHub.
    const response = await fetch(targetUrl.toString(), {
      method: "GET",
      headers,
    });

    const data = await response.text();

    // Forward GitHub response headers.
    const responseHeaders = new Headers();

    responseHeaders.set(
      "Content-Type",
      response.headers.get("content-type") ||
        "application/json"
    );

    [
      "x-ratelimit-limit",
      "x-ratelimit-remaining",
      "x-ratelimit-reset",
      "x-ratelimit-resource",
    ].forEach((header) => {
      const value = response.headers.get(header);

      if (value) {
        responseHeaders.set(header, value);
      }
    });

    return new Response(data, {
      status: response.status,
      headers: responseHeaders,
    });
  } catch (error) {
    console.error("GitHub API Proxy Error:", error);

    return Response.json(
      {
        message: "Unable to connect to GitHub API",
      },
      {
        status: 500,
      }
    );
  }
});
