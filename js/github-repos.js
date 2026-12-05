const githubUsername = "dan-g-dev";

const githubRepos = document.querySelector("#github-repos");
const githubStatus = document.querySelector("#github-status");

async function loadGithubRepos() {
    try {
        const response = await fetch(
            `https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=6`
        );

        if (!response.ok) {
            throw new Error("Failed to load repositories.");
        }

        const repos = await response.json();

        githubStatus.remove();

        if (repos.length === 0) {
            githubRepos.innerHTML =
                "<p>No repositories found.</p>";
            return;
        }

        repos.forEach((repo) => {
            const article = document.createElement("article");

            article.innerHTML = `
                <h3>
                    <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer">
                        ${repo.name}
                    </a>
                </h3>
                <p>${repo.description || "No description available."}</p>
                <p>Language: ${repo.language || "Not specified"}</p>
                <p>Updated: ${new Date(repo.updated_at).toLocaleDateString()}</p>
            `;

            githubRepos.appendChild(article);
        });
    } catch (error) {
        githubStatus.textContent =
            "Unable to load repositories. Please try again later.";
    }
}

loadGithubRepos();
