
import { defineHandler } from "nitro";

declare const process: {
  env: {
    GITHUB_TOKEN?: string;
  };
};

export default defineHandler(async (event) => {
  if (event.req.method !== "GET") {
    return new Response(
      JSON.stringify({
        message: "Method not allowed",
      }),
      {
        status: 405,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }

  try {
   const path =
  event.context.params?.path ||
  event.path?.replace(/^\/api\/github\/?/, "");

    if (!path || path.includes("..")) {
      return new Response(
        JSON.stringify({
          message: "Invalid GitHub API path",
        }),
        {
          status: 400,
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
    }

    const targetUrl = new URL(
      path,
      "https://api.github.com/"
    );

    targetUrl.search = event.url.search;

    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "DevBoard-GitHub-Dashboard",
    };

    const token = process.env.GITHUB_TOKEN;

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(
      targetUrl.toString(),
      {
        method: "GET",
        headers,
      }
    );

    const data = await response.text();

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

    return new Response(
      JSON.stringify({
        message: "Unable to connect to GitHub API",
      }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }
});
