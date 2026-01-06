import { convertUrl, getSupportedPlatforms } from './rules.js';

// ========== Configuration ==========
const DEFAULT_BASE_URL = window.ENV?.DEFAULT_BASE_URL || 'https://xget.xi-xu.me';

// ========== DOM Elements ==========
const baseUrlInput = document.getElementById('baseUrl');
const sourceUrlInput = document.getElementById('sourceUrl');
const resultContainer = document.getElementById('resultContainer');
const resultUrl = document.getElementById('resultUrl');
const platformBadge = document.getElementById('platformBadge');
const copyBtn = document.getElementById('copyBtn');
const errorMessage = document.getElementById('errorMessage');
const themeToggle = document.getElementById('themeToggle');
const platformList = document.getElementById('platformList');

// ========== Initialization ==========
function init() {
    // Load saved base URL or use default
    const savedBaseUrl = localStorage.getItem('baseUrl');
    baseUrlInput.value = savedBaseUrl || DEFAULT_BASE_URL;

    // Load saved source URL
    const savedSourceUrl = localStorage.getItem('sourceUrl');
    if (savedSourceUrl) {
        sourceUrlInput.value = savedSourceUrl;
    }

    // Load saved theme preference
    const savedTheme = localStorage.getItem('theme') ||
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    setTheme(savedTheme);

    // Set up event listeners
    sourceUrlInput.addEventListener('input', handleSourceUrlChange);
    baseUrlInput.addEventListener('input', handleBaseUrlChange);
    copyBtn.addEventListener('click', handleCopy);
    themeToggle.addEventListener('click', toggleTheme);

    // Populate supported platforms
    populatePlatformList();

    // Trigger initial conversion if there's saved source URL
    if (savedSourceUrl) {
        autoResizeTextarea();
        handleUrlConversion();
    }
}

// ========== Input Change Handlers ==========
function handleSourceUrlChange() {
    localStorage.setItem('sourceUrl', sourceUrlInput.value);
    autoResizeTextarea();
    handleUrlConversion();
}

function handleBaseUrlChange() {
    localStorage.setItem('baseUrl', baseUrlInput.value);
    handleUrlConversion();
}

// ========== Auto Resize Textarea ==========
function autoResizeTextarea() {
    // Reset height to auto to get the correct scrollHeight
    sourceUrlInput.style.height = 'auto';
    // Set height to scrollHeight, with min and max limits
    const minHeight = 56;
    const maxHeight = 300;
    const newHeight = Math.min(Math.max(sourceUrlInput.scrollHeight, minHeight), maxHeight);
    sourceUrlInput.style.height = newHeight + 'px';
}

// ========== URL Conversion ==========
function handleUrlConversion() {
    const sourceUrl = sourceUrlInput.value;
    const baseUrl = baseUrlInput.value || DEFAULT_BASE_URL;

    // Hide result and error by default
    resultContainer.classList.add('hidden');
    errorMessage.classList.add('hidden');

    if (!sourceUrl.trim()) {
        return; // No input, just hide everything
    }

    const result = convertUrl(sourceUrl, baseUrl);

    if (result.success) {
        resultUrl.textContent = result.result;
        platformBadge.textContent = result.platform;
        platformBadge.dataset.prefix = result.prefix;
        resultContainer.classList.remove('hidden');

        // Reset copy button state
        copyBtn.classList.remove('copied');
        copyBtn.querySelector('.copy-text').textContent = 'Copy';
    } else {
        let errorText = '';
        switch (result.error) {
            case 'invalid_url':
                errorText = 'Please enter a valid URL';
                break;
            case 'unsupported':
                errorText = 'This URL is not supported by XGet';
                break;
            default:
                return; // Empty input, don't show error
        }
        errorMessage.textContent = errorText;
        errorMessage.classList.remove('hidden');
    }
}

// ========== Clipboard ==========
async function handleCopy() {
    const text = resultUrl.textContent;

    try {
        await navigator.clipboard.writeText(text);
        showCopySuccess();
    } catch (err) {
        // Fallback for older browsers
        fallbackCopy(text);
    }
}

function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();

    try {
        document.execCommand('copy');
        showCopySuccess();
    } catch (err) {
        console.error('Failed to copy:', err);
    }

    document.body.removeChild(textarea);
}

function showCopySuccess() {
    copyBtn.classList.add('copied');
    copyBtn.querySelector('.copy-text').textContent = 'Copied!';

    setTimeout(() => {
        copyBtn.classList.remove('copied');
        copyBtn.querySelector('.copy-text').textContent = 'Copy';
    }, 2000);
}

// ========== Theme ==========
function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);

    // Update toggle icon
    const icon = themeToggle.querySelector('.theme-icon');
    icon.textContent = theme === 'dark' ? '☀️' : '🌙';
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
}

// ========== Platform List ==========
function populatePlatformList() {
    if (!platformList) return;

    const categories = getSupportedPlatforms();

    let html = '';
    for (const [category, platforms] of Object.entries(categories)) {
        html += `
      <div class="platform-category">
        <h4>${category}</h4>
        <div class="platform-tags">
          ${platforms.map(p => `<span class="platform-tag">${p}</span>`).join('')}
        </div>
      </div>
    `;
    }

    platformList.innerHTML = html;
}

// ========== Start the app ==========
document.addEventListener('DOMContentLoaded', init);
