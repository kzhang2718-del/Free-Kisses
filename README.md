# Teachable Machine Kiss Detector 💋

A purely static, client-side web application acting as a "Kiss Detector" using a custom Teachable Machine image model. When it detects a "Kiss", the interface kisses you back!

## How it works

This project is built with:
- Vanilla HTML/CSS/JavaScript
- TensorFlow.js
- Teachable Machine Image Library

It uses the `model.json`, `weights.bin`, and `metadata.json` files currently in this directory. These files are referenced using straightforward relative paths (`./model.json`).

## GitHub Pages Deployment

This code is **fully optimized** to be easily deployed to GitHub Pages without any extra build steps!

### Steps to Deploy:

1. **Initialize Git** (if you haven't already):
   ```bash
   git init
   git add .
   git commit -m "Initial commit of Kiss Detector web interface"
   ```

2. **Create a new repository** on GitHub and link it to your local directory:
   ```bash
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
   git push -u origin main
   ```

3. **Enable GitHub Pages**:
   - Go to your repository on GitHub.
   - Click on **Settings** -> **Pages** (on the left sidebar).
   - Under "Build and deployment", set the **Source** to `Deploy from a branch`.
   - Select the `main` branch and `/root` folder, then click **Save**.

4. **Done!**
   It might take a minute, but your application will be live at `https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/`!
