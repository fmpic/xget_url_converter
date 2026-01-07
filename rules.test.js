/**
 * XGet URL Converter - Test Suite
 * 
 * Test cases extracted from doc.md documentation.
 * Run with: node --experimental-vm-modules rules.test.js
 * Or open test.html in browser
 */

import { convertUrl } from './rules.js';

const BASE_URL = 'https://xget.xi-xu.me';

// ========== Test Cases from doc.md ==========
const TEST_CASES = [
    // ===== Git Platforms =====
    {
        name: 'GitHub',
        input: 'https://github.com/microsoft/vscode/archive/refs/heads/main.zip',
        expected: `${BASE_URL}/gh/microsoft/vscode/archive/refs/heads/main.zip`,
        platform: 'GitHub'
    },
    {
        name: 'GitHub no https',
        input: 'github.com/microsoft/vscode/archive/refs/heads/main.zip',
        expected: `${BASE_URL}/gh/microsoft/vscode/archive/refs/heads/main.zip`,
        platform: 'GitHub'
    },
    {
        name: 'GitHub http',
        input: 'http://github.com/microsoft/vscode/archive/refs/heads/main.zip',
        expected: `${BASE_URL}/gh/microsoft/vscode/archive/refs/heads/main.zip`,
        platform: 'GitHub'
    },
    {
        name: 'GitHub Gist',
        input: 'https://gist.github.com/xixu-me/e2ea9db6b1f143892495f796fef18631/raw/3b8807172ee492d0da3a7e370b0fb88fc97b53e6/Free-ChatGPT-Paid-Plan.md',
        expected: `${BASE_URL}/gist/xixu-me/e2ea9db6b1f143892495f796fef18631/raw/3b8807172ee492d0da3a7e370b0fb88fc97b53e6/Free-ChatGPT-Paid-Plan.md`,
        platform: 'GitHub Gist'
    },
    {
        name: 'GitLab',
        input: 'https://gitlab.com/gitlab-org/gitlab/-/archive/master/gitlab-master.zip',
        expected: `${BASE_URL}/gl/gitlab-org/gitlab/-/archive/master/gitlab-master.zip`,
        platform: 'GitLab'
    },
    {
        name: 'Gitea',
        input: 'https://gitea.com/gitea/gitea/archive/master.zip',
        expected: `${BASE_URL}/gitea/gitea/gitea/archive/master.zip`,
        platform: 'Gitea'
    },
    {
        name: 'Codeberg',
        input: 'https://codeberg.org/forgejo/forgejo/archive/forgejo.zip',
        expected: `${BASE_URL}/codeberg/forgejo/forgejo/archive/forgejo.zip`,
        platform: 'Codeberg'
    },
    {
        name: 'SourceForge',
        input: 'https://sourceforge.net/projects/sevenzip/files/7-Zip/23.01/7z2301-x64.exe/download',
        expected: `${BASE_URL}/sf/projects/sevenzip/files/7-Zip/23.01/7z2301-x64.exe/download`,
        platform: 'SourceForge'
    },
    {
        name: 'AOSP',
        input: 'https://android.googlesource.com/platform/frameworks/base',
        expected: `${BASE_URL}/aosp/platform/frameworks/base`,
        platform: 'AOSP'
    },

    // ===== Model Hubs =====
    {
        name: 'Hugging Face - Model',
        input: 'https://huggingface.co/microsoft/DialoGPT-medium/resolve/main/pytorch_model.bin',
        expected: `${BASE_URL}/hf/microsoft/DialoGPT-medium/resolve/main/pytorch_model.bin`,
        platform: 'Hugging Face'
    },
    {
        name: 'Hugging Face - Dataset',
        input: 'https://huggingface.co/datasets/rajpurkar/squad/resolve/main/plain_text/train-00000-of-00001.parquet',
        expected: `${BASE_URL}/hf/datasets/rajpurkar/squad/resolve/main/plain_text/train-00000-of-00001.parquet`,
        platform: 'Hugging Face'
    },
    {
        name: 'Civitai - Download',
        input: 'https://civitai.com/api/download/models/128713',
        expected: `${BASE_URL}/civitai/api/download/models/128713`,
        platform: 'Civitai'
    },
    {
        name: 'Civitai - API',
        input: 'https://civitai.com/api/v1/models/7240',
        expected: `${BASE_URL}/civitai/api/v1/models/7240`,
        platform: 'Civitai'
    },

    // ===== Package Managers =====
    {
        name: 'npm - Package',
        input: 'https://registry.npmjs.org/react/-/react-18.2.0.tgz',
        expected: `${BASE_URL}/npm/react/-/react-18.2.0.tgz`,
        platform: 'npm'
    },
    {
        name: 'npm - Metadata',
        input: 'https://registry.npmjs.org/lodash',
        expected: `${BASE_URL}/npm/lodash`,
        platform: 'npm'
    },
    {
        name: 'PyPI - Source',
        input: 'https://pypi.org/packages/source/r/requests/requests-2.31.0.tar.gz',
        expected: `${BASE_URL}/pypi/packages/source/r/requests/requests-2.31.0.tar.gz`,
        platform: 'PyPI'
    },
    {
        name: 'PyPI - Wheel',
        input: 'https://pypi.org/packages/py3/r/requests/requests-2.31.0-py3-none-any.whl',
        expected: `${BASE_URL}/pypi/packages/py3/r/requests/requests-2.31.0-py3-none-any.whl`,
        platform: 'PyPI'
    },
    {
        name: 'conda - Default Channel',
        input: 'https://repo.anaconda.com/pkgs/main/linux-64/numpy-1.24.3-py311h08b1b3b_1.conda',
        expected: `${BASE_URL}/conda/pkgs/main/linux-64/numpy-1.24.3-py311h08b1b3b_1.conda`,
        platform: 'conda'
    },
    {
        name: 'conda - Community Channel',
        input: 'https://conda.anaconda.org/conda-forge/linux-64/repodata.json',
        expected: `${BASE_URL}/conda/community/conda-forge/linux-64/repodata.json`,
        platform: 'conda (community)'
    },
    {
        name: 'Maven - JAR',
        input: 'https://repo1.maven.org/maven2/org/springframework/spring-core/5.3.21/spring-core-5.3.21.jar',
        expected: `${BASE_URL}/maven/maven2/org/springframework/spring-core/5.3.21/spring-core-5.3.21.jar`,
        platform: 'Maven'
    },
    {
        name: 'Gradle - Plugin',
        input: 'https://plugins.gradle.org/m2/org/gradle/gradle-hello-world-plugin/0.2/gradle-hello-world-plugin-0.2.jar',
        expected: `${BASE_URL}/gradle/m2/org/gradle/gradle-hello-world-plugin/0.2/gradle-hello-world-plugin-0.2.jar`,
        platform: 'Gradle'
    },
    {
        name: 'RubyGems - Gem',
        input: 'https://rubygems.org/gems/rails-7.0.4.gem',
        expected: `${BASE_URL}/rubygems/gems/rails-7.0.4.gem`,
        platform: 'RubyGems'
    },
    {
        name: 'CRAN - Package',
        input: 'https://cran.r-project.org/src/contrib/ggplot2_3.5.2.tar.gz',
        expected: `${BASE_URL}/cran/src/contrib/ggplot2_3.5.2.tar.gz`,
        platform: 'CRAN'
    },
    {
        name: 'CPAN - Module',
        input: 'https://www.cpan.org/modules/by-module/DBI/DBI-1.643.tar.gz',
        expected: `${BASE_URL}/cpan/modules/by-module/DBI/DBI-1.643.tar.gz`,
        platform: 'CPAN'
    },
    {
        name: 'CTAN - Package',
        input: 'https://tug.ctan.org/tex-archive/macros/latex/contrib/beamer.zip',
        expected: `${BASE_URL}/ctan/tex-archive/macros/latex/contrib/beamer.zip`,
        platform: 'CTAN'
    },
    {
        name: 'Go Modules',
        input: 'https://proxy.golang.org/github.com/gin-gonic/gin/@v/v1.9.1.zip',
        expected: `${BASE_URL}/golang/github.com/gin-gonic/gin/@v/v1.9.1.zip`,
        platform: 'Go Modules'
    },
    {
        name: 'NuGet - Package',
        input: 'https://api.nuget.org/v3-flatcontainer/newtonsoft.json/13.0.3/newtonsoft.json.13.0.3.nupkg',
        expected: `${BASE_URL}/nuget/v3-flatcontainer/newtonsoft.json/13.0.3/newtonsoft.json.13.0.3.nupkg`,
        platform: 'NuGet'
    },
    {
        name: 'Rust Crates - Download',
        input: 'https://crates.io/api/v1/crates/serde/1.0.0/download',
        expected: `${BASE_URL}/crates/serde/1.0.0/download`,
        platform: 'Rust Crates'
    },
    {
        name: 'Packagist',
        input: 'https://repo.packagist.org/p2/symfony/console.json',
        expected: `${BASE_URL}/packagist/p2/symfony/console.json`,
        platform: 'Packagist'
    },
    {
        name: 'Homebrew - Formula',
        input: 'https://github.com/Homebrew/homebrew-core/raw/HEAD/Formula/g/git.rb',
        expected: `${BASE_URL}/homebrew/homebrew-core/raw/HEAD/Formula/g/git.rb`,
        platform: 'Homebrew'
    },
    {
        name: 'Homebrew - API',
        input: 'https://formulae.brew.sh/api/formula/git.json',
        expected: `${BASE_URL}/homebrew/api/formula/git.json`,
        platform: 'Homebrew API'
    },

    // ===== Linux Distributions =====
    {
        name: 'Debian',
        input: 'https://deb.debian.org/debian/pool/main/c/curl/curl_7.88.1-10+deb12u4_amd64.deb',
        expected: `${BASE_URL}/debian/debian/pool/main/c/curl/curl_7.88.1-10+deb12u4_amd64.deb`,
        platform: 'Debian'
    },
    {
        name: 'Ubuntu',
        input: 'https://archive.ubuntu.com/ubuntu/pool/main/g/git/git_2.34.1-1ubuntu1.9_amd64.deb',
        expected: `${BASE_URL}/ubuntu/ubuntu/pool/main/g/git/git_2.34.1-1ubuntu1.9_amd64.deb`,
        platform: 'Ubuntu'
    },
    {
        name: 'Fedora',
        input: 'https://dl.fedoraproject.org/pub/fedora/linux/releases/39/Everything/x86_64/os/Packages/n/nginx-1.24.0-1.fc39.x86_64.rpm',
        expected: `${BASE_URL}/fedora/pub/fedora/linux/releases/39/Everything/x86_64/os/Packages/n/nginx-1.24.0-1.fc39.x86_64.rpm`,
        platform: 'Fedora'
    },
    {
        name: 'Rocky Linux',
        input: 'https://download.rockylinux.org/pub/rocky/9/BaseOS/x86_64/os/Packages/b/bash-5.1.8-6.el9.x86_64.rpm',
        expected: `${BASE_URL}/rocky/pub/rocky/9/BaseOS/x86_64/os/Packages/b/bash-5.1.8-6.el9.x86_64.rpm`,
        platform: 'Rocky Linux'
    },
    {
        name: 'openSUSE',
        input: 'https://download.opensuse.org/distribution/leap/15.5/repo/oss/x86_64/vim-9.0.1572-150500.20.8.1.x86_64.rpm',
        expected: `${BASE_URL}/opensuse/distribution/leap/15.5/repo/oss/x86_64/vim-9.0.1572-150500.20.8.1.x86_64.rpm`,
        platform: 'openSUSE'
    },
    {
        name: 'Arch Linux',
        input: 'https://geo.mirror.pkgbuild.com/core/os/x86_64/linux-6.6.10.arch1-1-x86_64.pkg.tar.zst',
        expected: `${BASE_URL}/arch/core/os/x86_64/linux-6.6.10.arch1-1-x86_64.pkg.tar.zst`,
        platform: 'Arch Linux'
    },

    // ===== Other Platforms =====
    {
        name: 'Apache - Kafka',
        input: 'https://downloads.apache.org/kafka/3.6.1/kafka_2.13-3.6.1.tgz',
        expected: `${BASE_URL}/apache/kafka/3.6.1/kafka_2.13-3.6.1.tgz`,
        platform: 'Apache'
    },
    {
        name: 'arXiv - PDF',
        input: 'https://arxiv.org/pdf/2301.07041.pdf',
        expected: `${BASE_URL}/arxiv/pdf/2301.07041.pdf`,
        platform: 'arXiv'
    },
    {
        name: 'arXiv - E-print',
        input: 'https://arxiv.org/e-print/2301.07041',
        expected: `${BASE_URL}/arxiv/e-print/2301.07041`,
        platform: 'arXiv'
    },
    {
        name: 'F-Droid - APK',
        input: 'https://f-droid.org/repo/org.fdroid.fdroid_1016050.apk',
        expected: `${BASE_URL}/fdroid/repo/org.fdroid.fdroid_1016050.apk`,
        platform: 'F-Droid'
    },
    {
        name: 'Jenkins - Update Center',
        input: 'https://updates.jenkins.io/update-center.json',
        expected: `${BASE_URL}/jenkins/update-center.json`,
        platform: 'Jenkins'
    },
    {
        name: 'Jenkins - Plugin',
        input: 'https://updates.jenkins.io/download/plugins/maven-plugin/3.27/maven-plugin.hpi',
        expected: `${BASE_URL}/jenkins/download/plugins/maven-plugin/3.27/maven-plugin.hpi`,
        platform: 'Jenkins'
    },

    // ===== Container Registries =====
    {
        name: 'Docker Hub - Official',
        input: 'https://registry-1.docker.io/v2/library/nginx/manifests/latest',
        expected: `${BASE_URL}/cr/docker/v2/library/nginx/manifests/latest`,
        platform: 'Docker Hub'
    },
    {
        name: 'Docker Hub - Official2',
        input: 'https://docker.io/v2/library/nginx/manifests/latest',
        expected: `${BASE_URL}/cr/docker/v2/library/nginx/manifests/latest`,
        platform: 'Docker Hub'
    },
    {
        name: 'Docker Hub - User',
        input: 'https://registry-1.docker.io/v2/nginxinc/nginx-unprivileged/manifests/latest',
        expected: `${BASE_URL}/cr/docker/v2/nginxinc/nginx-unprivileged/manifests/latest`,
        platform: 'Docker Hub'
    },
    {
        name: 'GitHub Container Registry',
        input: 'https://ghcr.io/v2/nginxinc/nginx-unprivileged/manifests/latest',
        expected: `${BASE_URL}/cr/ghcr/v2/nginxinc/nginx-unprivileged/manifests/latest`,
        platform: 'GitHub Container Registry'
    },
    {
        name: 'Google Container Registry',
        input: 'https://gcr.io/v2/distroless/base/manifests/latest',
        expected: `${BASE_URL}/cr/gcr/v2/distroless/base/manifests/latest`,
        platform: 'Google Container Registry'
    },
    {
        name: 'Quay.io',
        input: 'https://quay.io/v2/prometheus/prometheus/manifests/latest',
        expected: `${BASE_URL}/cr/quay/v2/prometheus/prometheus/manifests/latest`,
        platform: 'Quay.io'
    },
    {
        name: 'Microsoft Container Registry',
        input: 'https://mcr.microsoft.com/v2/dotnet/sdk/manifests/latest',
        expected: `${BASE_URL}/cr/mcr/v2/dotnet/sdk/manifests/latest`,
        platform: 'Microsoft Container Registry'
    },
    {
        name: 'Kubernetes Registry',
        input: 'https://registry.k8s.io/v2/kube-apiserver/manifests/v1.28.0',
        expected: `${BASE_URL}/cr/k8s/v2/kube-apiserver/manifests/v1.28.0`,
        platform: 'Kubernetes Registry'
    },

    // ===== AI Inference Providers =====
    {
        name: 'OpenAI',
        input: 'https://api.openai.com/v1/chat/completions',
        expected: `${BASE_URL}/ip/openai/v1/chat/completions`,
        platform: 'OpenAI'
    },
    {
        name: 'Anthropic',
        input: 'https://api.anthropic.com/v1/messages',
        expected: `${BASE_URL}/ip/anthropic/v1/messages`,
        platform: 'Anthropic'
    },
    {
        name: 'Gemini',
        input: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent',
        expected: `${BASE_URL}/ip/gemini/v1beta/models/gemini-2.5-flash:generateContent`,
        platform: 'Gemini'
    },
    {
        name: 'HF Inference',
        input: 'https://router.huggingface.co/hf-inference/models/openai/whisper-large-v3',
        expected: `${BASE_URL}/ip/huggingface/hf-inference/models/openai/whisper-large-v3`,
        platform: 'HF Inference'
    },
    {
        name: 'Groq',
        input: 'https://api.groq.com/openai/v1/chat/completions',
        expected: `${BASE_URL}/ip/groq/openai/v1/chat/completions`,
        platform: 'Groq'
    },
    {
        name: 'Mistral AI',
        input: 'https://api.mistral.ai/v1/chat/completions',
        expected: `${BASE_URL}/ip/mistralai/v1/chat/completions`,
        platform: 'Mistral AI'
    },
    {
        name: 'Together',
        input: 'https://api.together.xyz/v1/chat/completions',
        expected: `${BASE_URL}/ip/together/v1/chat/completions`,
        platform: 'Together'
    },
    {
        name: 'OpenRouter',
        input: 'https://openrouter.ai/api/v1/chat/completions',
        expected: `${BASE_URL}/ip/openrouter/api/v1/chat/completions`,
        platform: 'OpenRouter'
    },

    // ===== Error Cases =====
    {
        name: 'Unsupported URL',
        input: 'https://example.com/some/path',
        expected: null,
        platform: null,
        shouldFail: true
    },
    {
        name: 'Invalid URL',
        input: 'not-a-valid-url',
        expected: null,
        platform: null,
        shouldFail: true
    },
    {
        name: 'Empty input',
        input: '',
        expected: null,
        platform: null,
        shouldFail: true
    }
];

// ========== Test Runner ==========
function runTests() {
    let passed = 0;
    let failed = 0;
    const failures = [];

    console.log('🧪 XGet URL Converter - Test Suite\n');
    console.log('='.repeat(60) + '\n');

    for (const testCase of TEST_CASES) {
        const result = convertUrl(testCase.input, BASE_URL);

        let testPassed = false;

        if (testCase.shouldFail) {
            testPassed = !result.success;
        } else {
            testPassed = result.success && result.result === testCase.expected;
        }

        if (testPassed) {
            console.log(`✅ ${testCase.name}`);
            passed++;
        } else {
            console.log(`❌ ${testCase.name}`);
            failures.push({
                name: testCase.name,
                input: testCase.input,
                expected: testCase.expected,
                actual: result.success ? result.result : `Error: ${result.error}`,
                platform: result.platform
            });
            failed++;
        }
    }

    console.log('\n' + '='.repeat(60));
    console.log(`\n📊 Results: ${passed} passed, ${failed} failed\n`);

    if (failures.length > 0) {
        console.log('❌ Failed tests:\n');
        for (const f of failures) {
            console.log(`  ${f.name}:`);
            console.log(`    Input:    ${f.input}`);
            console.log(`    Expected: ${f.expected}`);
            console.log(`    Actual:   ${f.actual}`);
            console.log('');
        }
    }

    return { passed, failed, total: TEST_CASES.length };
}

// Run tests if executed directly
runTests();

// Export for use in browser
export { TEST_CASES, runTests };
