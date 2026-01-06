/**
 * Cloudflare Pages Middleware
 * 
 * This middleware intercepts HTML responses and injects environment variables
 * into the page, allowing dynamic configuration through Cloudflare Pages settings.
 * 
 * Environment Variables:
 * - DEFAULT_BASE_URL: The default XGet base URL (e.g., https://xget.xi-xu.me)
 */

export async function onRequest(context) {
    const { request, env, next } = context;

    // Get the response from the origin
    const response = await next();

    // Only process HTML responses
    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('text/html')) {
        return response;
    }

    // Get the HTML content
    let html = await response.text();

    // Build the environment object to inject
    const envConfig = {
        DEFAULT_BASE_URL: env.DEFAULT_BASE_URL || 'https://xget.xi-xu.me'
    };

    // Replace the placeholder script with actual environment values
    const envScript = `<script>
    window.ENV = ${JSON.stringify(envConfig)};
  </script>`;

    // Replace the existing ENV script block
    html = html.replace(
        /<script>\s*window\.ENV\s*=\s*\{[^}]*\};\s*<\/script>/,
        envScript
    );

    // Return the modified response
    return new Response(html, {
        status: response.status,
        statusText: response.statusText,
        headers: response.headers
    });
}
