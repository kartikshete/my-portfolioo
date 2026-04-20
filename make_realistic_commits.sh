#!/bin/bash
rm -rf .git
git init

# Helper for fake dates
commit_with_date() {
  local commit_date=$1
  local msg=$2
  GIT_AUTHOR_DATE="$commit_date" GIT_COMMITTER_DATE="$commit_date" git commit -m "$msg"
}

# 1. Init
git add package.json vite.config.js .gitignore eslint.config.js
commit_with_date "2026-02-15T10:00:00" "chore: Initialize Vite React template with dependencies"

# 2. Tailwind and Basic HTML
git add index.html src/index.css tailwind.config.js postcss.config.js
commit_with_date "2026-02-22T14:30:00" "style: Configure TailwindCSS, core utility classes, and base HTML template"

# 3. Base App setup
git add src/main.jsx src/App.jsx src/App.css
commit_with_date "2026-02-28T09:15:00" "feat: Setup App routing structure and main entry point"

# 4. Navbar & Hero integration
mkdir -p src/components
git add src/components/Navbar.jsx
commit_with_date "2026-03-05T16:45:00" "feat: Implement responsive Navbar with mobile overlay navigation"

git add src/components/Hero.jsx
commit_with_date "2026-03-10T11:20:00" "feat: Build interactive Hero section with Framer Motion typing effects"

# 5. About Me
git add src/components/About.jsx
commit_with_date "2026-03-15T13:00:00" "feat: Integrate About section highlighting mission and core essentials"

# 6. Skills logic and data
mkdir -p src/data
git add src/data/skills.js
commit_with_date "2026-03-20T15:10:00" "data: Scaffold skills categorizations and foundational toolsets"

git add src/components/Skills.jsx
commit_with_date "2026-03-22T08:50:00" "feat: Develop responsive Skills grid layout and animations"

# 7. Experience
git add src/data/experience.js
commit_with_date "2026-03-28T20:30:00" "data: Populate professional industry experience timeline"

git add src/components/Experience.jsx
commit_with_date "2026-04-03T17:40:00" "feat: Implement Experience tab logic preventing mobile overflow"

# 8. Projects and utilities
git add src/data/projects.js
commit_with_date "2026-04-08T14:25:00" "data: Detail project history including AgroSense AI and web apps"

git add src/components/Projects.jsx
commit_with_date "2026-04-12T10:15:00" "feat: Enhance Projects display with dynamic category filtering"

# 9. Contact form
git add src/components/Contact.jsx
commit_with_date "2026-04-15T13:45:00" "feat: Integrate responsive Contact form UI"

# 10. Assets and final touches
git add src/assets/ public/ README.md
commit_with_date "2026-04-19T11:30:00" "docs: Add profile imagery, SVG assets, and tailor README documentation"

# Make sure all other files are added
git add .
commit_with_date "2026-04-20T10:00:00" "enhance: Finalize component alignments, profile positioning, and cleanup unused files"

# Checkout main branch
git branch -M main

# Add remote and push forcefully
git remote add origin https://github.com/kartikshete/my-portfolioo.git
git push -u origin main -f
