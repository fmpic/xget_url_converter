/**
 * XGet URL Conversion Rules
 * 
 * Each rule defines:
 * - prefix: The XGet URL prefix to use
 * - pattern: Regex to match the original URL
 * - name: Human-readable platform name
 * - extract: Optional function to extract the path (defaults to first capture group)
 */

export const URL_RULES = [
    // ========== Homebrew (must be before GitHub to match github.com/Homebrew) ==========
    { prefix: 'homebrew', pattern: /^(?:https?:\/\/)?github\.com\/Homebrew\/(.+)$/, name: 'Homebrew' },
    { prefix: 'homebrew/api', pattern: /^(?:https?:\/\/)?formulae\.brew\.sh\/api\/(.+)$/, name: 'Homebrew API', extract: (m) => m[1] },
    { prefix: 'homebrew/bottles', pattern: /^(?:https?:\/\/)?ghcr\.io\/(v2\/homebrew\/.+)$/, name: 'Homebrew Bottles' },

    // ========== Git Platforms ==========
    { prefix: 'gh', pattern: /^(?:(?:https?:\/\/)?)?github\.com\/(.+)$/, name: 'GitHub' },
    { prefix: 'gist', pattern: /^(?:https?:\/\/)?gist\.github\.com\/(.+)$/, name: 'GitHub Gist' },
    { prefix: 'gl', pattern: /^(?:https?:\/\/)?gitlab\.com\/(.+)$/, name: 'GitLab' },
    { prefix: 'gitea', pattern: /^(?:https?:\/\/)?gitea\.com\/(.+)$/, name: 'Gitea' },
    { prefix: 'codeberg', pattern: /^(?:https?:\/\/)?codeberg\.org\/(.+)$/, name: 'Codeberg' },
    { prefix: 'sf', pattern: /^(?:https?:\/\/)?sourceforge\.net\/(.+)$/, name: 'SourceForge' },
    { prefix: 'aosp', pattern: /^(?:https?:\/\/)?android\.googlesource\.com\/(.+)$/, name: 'AOSP' },

    // ========== Model Hubs ==========
    { prefix: 'hf', pattern: /^(?:https?:\/\/)?huggingface\.co\/(.+)$/, name: 'Hugging Face' },
    { prefix: 'civitai', pattern: /^(?:https?:\/\/)?civitai\.com\/(.+)$/, name: 'Civitai' },

    // ========== Package Managers ==========
    { prefix: 'npm', pattern: /^(?:https?:\/\/)?registry\.npmjs\.org\/(.+)$/, name: 'npm' },
    { prefix: 'pypi', pattern: /^(?:https?:\/\/)?pypi\.org\/(.+)$/, name: 'PyPI' },
    { prefix: 'conda', pattern: /^(?:https?:\/\/)?repo\.anaconda\.com\/(.+)$/, name: 'conda' },
    { prefix: 'conda/community', pattern: /^(?:https?:\/\/)?conda\.anaconda\.org\/(.+)$/, name: 'conda (community)' },
    { prefix: 'maven', pattern: /^(?:https?:\/\/)?repo1\.maven\.org\/(.+)$/, name: 'Maven' },
    { prefix: 'gradle', pattern: /^(?:https?:\/\/)?plugins\.gradle\.org\/(.+)$/, name: 'Gradle' },
    { prefix: 'rubygems', pattern: /^(?:https?:\/\/)?rubygems\.org\/(.+)$/, name: 'RubyGems' },
    { prefix: 'cran', pattern: /^(?:https?:\/\/)?cran\.r-project\.org\/(.+)$/, name: 'CRAN' },
    { prefix: 'cpan', pattern: /^(?:https?:\/\/)?www\.cpan\.org\/(.+)$/, name: 'CPAN' },
    { prefix: 'ctan', pattern: /^(?:https?:\/\/)?tug\.ctan\.org\/(.+)$/, name: 'CTAN' },
    { prefix: 'golang', pattern: /^(?:https?:\/\/)?proxy\.golang\.org\/(.+)$/, name: 'Go Modules' },
    { prefix: 'nuget', pattern: /^(?:https?:\/\/)?api\.nuget\.org\/(.+)$/, name: 'NuGet' },
    { prefix: 'crates', pattern: /^(?:https?:\/\/)?crates\.io\/api\/v1\/crates\/(.+)$/, name: 'Rust Crates', extract: (m) => m[1] },
    { prefix: 'crates', pattern: /^(?:https?:\/\/)?crates\.io\/(.*)$/, name: 'Rust Crates' },
    { prefix: 'packagist', pattern: /^(?:https?:\/\/)?repo\.packagist\.org\/(.+)$/, name: 'Packagist' },

    // ========== Linux Distributions ==========
    { prefix: 'debian', pattern: /^(?:https?:\/\/)?deb\.debian\.org\/(.+)$/, name: 'Debian' },
    { prefix: 'ubuntu', pattern: /^(?:https?:\/\/)?archive\.ubuntu\.com\/(.+)$/, name: 'Ubuntu' },
    { prefix: 'fedora', pattern: /^(?:https?:\/\/)?dl\.fedoraproject\.org\/(.+)$/, name: 'Fedora' },
    { prefix: 'rocky', pattern: /^(?:https?:\/\/)?download\.rockylinux\.org\/(.+)$/, name: 'Rocky Linux' },
    { prefix: 'opensuse', pattern: /^(?:https?:\/\/)?download\.opensuse\.org\/(.+)$/, name: 'openSUSE' },
    { prefix: 'arch', pattern: /^(?:https?:\/\/)?geo\.mirror\.pkgbuild\.com\/(.+)$/, name: 'Arch Linux' },

    // ========== Other Platforms ==========
    { prefix: 'apache', pattern: /^(?:https?:\/\/)?downloads\.apache\.org\/(.+)$/, name: 'Apache' },
    { prefix: 'arxiv', pattern: /^(?:https?:\/\/)?arxiv\.org\/(.+)$/, name: 'arXiv' },
    { prefix: 'fdroid', pattern: /^(?:https?:\/\/)?f-droid\.org\/(.+)$/, name: 'F-Droid' },
    { prefix: 'jenkins', pattern: /^(?:https?:\/\/)?updates\.jenkins\.io\/(.+)$/, name: 'Jenkins' },

    // ========== Container Registries (cr/) ==========
    { prefix: 'cr/docker', pattern: /^(?:https?:\/\/)?(?:registry-1\.)?docker\.io\/(.+)$/, name: 'Docker Hub' },
    { prefix: 'cr/quay', pattern: /^(?:https?:\/\/)?quay\.io\/(.+)$/, name: 'Quay.io' },
    { prefix: 'cr/gcr', pattern: /^(?:https?:\/\/)?gcr\.io\/(.+)$/, name: 'Google Container Registry' },
    { prefix: 'cr/mcr', pattern: /^(?:https?:\/\/)?mcr\.microsoft\.com\/(.+)$/, name: 'Microsoft Container Registry' },
    { prefix: 'cr/ecr', pattern: /^(?:https?:\/\/)?public\.ecr\.aws\/(.+)$/, name: 'Amazon ECR Public' },
    { prefix: 'cr/ghcr', pattern: /^(?:https?:\/\/)?ghcr\.io\/(.+)$/, name: 'GitHub Container Registry' },
    { prefix: 'cr/gitlab', pattern: /^(?:https?:\/\/)?registry\.gitlab\.com\/(.+)$/, name: 'GitLab Container Registry' },
    { prefix: 'cr/redhat', pattern: /^(?:https?:\/\/)?registry\.redhat\.io\/(.+)$/, name: 'Red Hat Registry' },
    { prefix: 'cr/oracle', pattern: /^(?:https?:\/\/)?container-registry\.oracle\.com\/(.+)$/, name: 'Oracle Container Registry' },
    { prefix: 'cr/cloudsmith', pattern: /^(?:https?:\/\/)?docker\.cloudsmith\.io\/(.+)$/, name: 'Cloudsmith' },
    { prefix: 'cr/digitalocean', pattern: /^(?:https?:\/\/)?registry\.digitalocean\.com\/(.+)$/, name: 'DigitalOcean Registry' },
    { prefix: 'cr/vmware', pattern: /^(?:https?:\/\/)?projects\.registry\.vmware\.com\/(.+)$/, name: 'VMware Registry' },
    { prefix: 'cr/k8s', pattern: /^(?:https?:\/\/)?registry\.k8s\.io\/(.+)$/, name: 'Kubernetes Registry' },
    { prefix: 'cr/heroku', pattern: /^(?:https?:\/\/)?registry\.heroku\.com\/(.+)$/, name: 'Heroku Registry' },
    { prefix: 'cr/suse', pattern: /^(?:https?:\/\/)?registry\.suse\.com\/(.+)$/, name: 'SUSE Registry' },
    { prefix: 'cr/opensuse', pattern: /^(?:https?:\/\/)?registry\.opensuse\.org\/(.+)$/, name: 'openSUSE Registry' },
    { prefix: 'cr/gitpod', pattern: /^(?:https?:\/\/)?registry\.gitpod\.io\/(.+)$/, name: 'Gitpod Registry' },

    // ========== AI Inference Providers (ip/) ==========
    { prefix: 'ip/openai', pattern: /^(?:https?:\/\/)?api\.openai\.com\/(.+)$/, name: 'OpenAI' },
    { prefix: 'ip/anthropic', pattern: /^(?:https?:\/\/)?api\.anthropic\.com\/(.+)$/, name: 'Anthropic' },
    { prefix: 'ip/gemini', pattern: /^(?:https?:\/\/)?generativelanguage\.googleapis\.com\/(.+)$/, name: 'Gemini' },
    { prefix: 'ip/vertexai', pattern: /^(?:https?:\/\/)?aiplatform\.googleapis\.com\/(.+)$/, name: 'Vertex AI' },
    { prefix: 'ip/cohere', pattern: /^(?:https?:\/\/)?api\.cohere\.ai\/(.+)$/, name: 'Cohere' },
    { prefix: 'ip/mistralai', pattern: /^(?:https?:\/\/)?api\.mistral\.ai\/(.+)$/, name: 'Mistral AI' },
    { prefix: 'ip/xai', pattern: /^(?:https?:\/\/)?api\.x\.ai\/(.+)$/, name: 'xAI' },
    { prefix: 'ip/githubmodels', pattern: /^(?:https?:\/\/)?models\.github\.ai\/(.+)$/, name: 'GitHub Models' },
    { prefix: 'ip/nvidiaapi', pattern: /^(?:https?:\/\/)?integrate\.api\.nvidia\.com\/(.+)$/, name: 'NVIDIA API' },
    { prefix: 'ip/perplexity', pattern: /^(?:https?:\/\/)?api\.perplexity\.ai\/(.+)$/, name: 'Perplexity' },
    { prefix: 'ip/groq', pattern: /^(?:https?:\/\/)?api\.groq\.com\/(.+)$/, name: 'Groq' },
    { prefix: 'ip/cerebras', pattern: /^(?:https?:\/\/)?api\.cerebras\.ai\/(.+)$/, name: 'Cerebras' },
    { prefix: 'ip/sambanova', pattern: /^(?:https?:\/\/)?api\.sambanova\.ai\/(.+)$/, name: 'SambaNova' },
    { prefix: 'ip/siray', pattern: /^(?:https?:\/\/)?api\.siray\.ai\/(.+)$/, name: 'Siray' },
    { prefix: 'ip/huggingface', pattern: /^(?:https?:\/\/)?router\.huggingface\.co\/(.+)$/, name: 'HF Inference' },
    { prefix: 'ip/together', pattern: /^(?:https?:\/\/)?api\.together\.xyz\/(.+)$/, name: 'Together' },
    { prefix: 'ip/replicate', pattern: /^(?:https?:\/\/)?api\.replicate\.com\/(.+)$/, name: 'Replicate' },
    { prefix: 'ip/fireworks', pattern: /^(?:https?:\/\/)?api\.fireworks\.ai\/(.+)$/, name: 'Fireworks' },
    { prefix: 'ip/nebius', pattern: /^(?:https?:\/\/)?api\.studio\.nebius\.ai\/(.+)$/, name: 'Nebius' },
    { prefix: 'ip/jina', pattern: /^(?:https?:\/\/)?api\.jina\.ai\/(.+)$/, name: 'Jina' },
    { prefix: 'ip/voyageai', pattern: /^(?:https?:\/\/)?api\.voyageai\.com\/(.+)$/, name: 'Voyage AI' },
    { prefix: 'ip/falai', pattern: /^(?:https?:\/\/)?fal\.run\/(.+)$/, name: 'Fal AI' },
    { prefix: 'ip/novita', pattern: /^(?:https?:\/\/)?api\.novita\.ai\/(.+)$/, name: 'Novita' },
    { prefix: 'ip/burncloud', pattern: /^(?:https?:\/\/)?ai\.burncloud\.com\/(.+)$/, name: 'Burncloud' },
    { prefix: 'ip/openrouter', pattern: /^(?:https?:\/\/)?openrouter\.ai\/(.+)$/, name: 'OpenRouter' },
    { prefix: 'ip/poe', pattern: /^(?:https?:\/\/)?api\.poe\.com\/(.+)$/, name: 'Poe' },
    { prefix: 'ip/featherlessai', pattern: /^(?:https?:\/\/)?api\.featherless\.ai\/(.+)$/, name: 'Featherless AI' },
    { prefix: 'ip/hyperbolic', pattern: /^(?:https?:\/\/)?api\.hyperbolic\.xyz\/(.+)$/, name: 'Hyperbolic' },
];

/**
 * Convert a source URL to XGet accelerated URL
 * @param {string} sourceUrl - The original URL to convert
 * @param {string} baseUrl - The XGet base URL
 * @returns {{ success: boolean, result?: string, platform?: string, error?: string }}
 */
export function convertUrl(sourceUrl, baseUrl) {
    let trimmedUrl = sourceUrl.trim();

    if (!trimmedUrl) {
        return { success: false, error: 'empty' };
    }

    if (!/^https?:\/\//i.test(trimmedUrl)) {
        trimmedUrl = 'https://' + trimmedUrl;
    }

    // Validate URL format
    try {
        new URL(trimmedUrl);
    } catch {
        return { success: false, error: 'invalid_url' };
    }

    // Try to match against all rules
    for (const rule of URL_RULES) {
        const match = trimmedUrl.match(rule.pattern);
        if (match) {
            const path = rule.extract ? rule.extract(match) : match[1];
            const cleanBaseUrl = baseUrl.replace(/\/+$/, ''); // Remove trailing slashes
            const result = `${cleanBaseUrl}/${rule.prefix}/${path}`;

            return {
                success: true,
                result,
                platform: rule.name,
                prefix: rule.prefix
            };
        }
    }

    return { success: false, error: 'unsupported' };
}

/**
 * Get all supported platforms grouped by category
 * @returns {Object} Platforms grouped by category
 */
export function getSupportedPlatforms() {
    const categories = {
        'Git Platforms': ['GitHub', 'GitHub Gist', 'GitLab', 'Gitea', 'Codeberg', 'SourceForge', 'AOSP'],
        'Model Hubs': ['Hugging Face', 'Civitai'],
        'Package Managers': ['npm', 'PyPI', 'conda', 'Maven', 'Gradle', 'RubyGems', 'CRAN', 'CPAN', 'CTAN', 'Go Modules', 'NuGet', 'Rust Crates', 'Packagist', 'Homebrew'],
        'Linux Distributions': ['Debian', 'Ubuntu', 'Fedora', 'Rocky Linux', 'openSUSE', 'Arch Linux'],
        'Container Registries': URL_RULES.filter(r => r.prefix.startsWith('cr/')).map(r => r.name),
        'AI Inference Providers': URL_RULES.filter(r => r.prefix.startsWith('ip/')).map(r => r.name),
        'Other': ['Apache', 'arXiv', 'F-Droid', 'Jenkins']
    };

    return categories;
}
