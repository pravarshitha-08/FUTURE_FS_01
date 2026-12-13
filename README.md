# M Pravarshitha | Portfolio Website

A responsive, SEO-friendly personal portfolio built with plain HTML, CSS and JavaScript (no build step).
Sections: Home, About (education timeline), Skills, Projects, Leadership & Achievements, Contact. Includes dark/light mode and a contact form.

## Project structure

index.html   page content and SEO meta tags
style.css    design tokens, layout, dark mode, responsive rules
script.js    theme toggle, mobile menu, contact form

## Contact form (email notifications)
The form uses Web3Forms and the access key is already set in `index.html` (`name="access_key"`). Submissions are emailed to the address the key was created with. To use a different inbox, get a new key at https://web3forms.com and replace it.

## Deploy with GitHub Pages
1. Create a public repository, e.g. `portfolio`, and push these files to the `main` branch.
2. Go to **Settings > Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
3. Your site goes live at `https://<your-username>.github.io/portfolio/` within a minute or two.
