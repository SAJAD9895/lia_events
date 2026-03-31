---
description: Deploy the project to Netlify
---

To deploy your project to Netlify:

### Option 1: Automatic Deployment (Recommended)
1. Push your code to a GitHub, GitLab, or Bitbucket repository.
2. Log in to [Netlify](https://app.netlify.com/).
3. Click "Add new site" > "Import an existing project".
4. Select your repository.
5. Netlify will automatically detect the settings from `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
6. Click "Deploy site".

### Option 2: Manual Deployment (Drag and Drop)
1. Run the build command:
   ```bash
   npm run build
   ```
2. Go to the [Netlify Drop](https://app.netlify.com/drop) page.
3. Drag and drop the `dist/` folder from your project into the browser.

### Option 3: Netlify CLI
If you have the Netlify CLI installed:
// turbo
1. Deploy the `dist` folder:
   ```bash
   netlify deploy --prod --dir=dist
   ```
