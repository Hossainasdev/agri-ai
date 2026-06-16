# Uploading this project to GitHub

This repository includes a helper PowerShell script to create a GitHub repository and push the current folder to it.

Files added:
- `scripts/upload-to-github.ps1` — interactive PowerShell script that:
  - Prompts for your GitHub username, repo name, and Personal Access Token (PAT)
  - Creates a repository via the GitHub API
  - Initializes the current folder (if needed), makes an initial commit, and pushes to GitHub
  - Resets the remote URL to avoid leaving the PAT in git config

How to use (PowerShell v5.1 on Windows):

1. Open PowerShell and change to the project root folder (where this repository lives).
2. Run the script:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\upload-to-github.ps1
```

3. Follow the prompts. Provide a Personal Access Token (PAT) when requested. Recommended scopes:
   - For new public repositories: `public_repo`
   - For private repositories: `repo` (full repo scope)

Security notes and recommendations:
- The script uses your PAT temporarily to create the repo and to push. It attempts to remove the token from the remote URL immediately after pushing, and it clears the token variable from the session.
- Avoid embedding long-lived tokens in scripts. Prefer creating a short-lived PAT or revoking the token after use.
- If you prefer not to type a PAT interactively, you can export it to an environment variable in your session temporarily (not stored) and modify the script to read it from `$env:GITHUB_TOKEN` instead.

Troubleshooting:
- Ensure `git` is installed and on your PATH.
- If `git push` fails due to authentication, confirm your PAT has the correct scopes and that two-factor authentication (2FA) is handled (PATs work with 2FA).
- If you get rate-limited by GitHub, wait and retry.

After running the script, open the URL printed by the script (e.g., `https://github.com/your-username/your-repo`) to verify the files were uploaded.

If you want, I can also:
- Create a remote with SSH instead of HTTPS (requires your SSH key setup), or
- Prepare a version of the script that reads the PAT from `$env:GITHUB_TOKEN`.

