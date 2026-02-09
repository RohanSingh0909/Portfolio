# Deploying Your Portfolio to Vercel

Your portfolio has been successfully built! Follow these steps to deploy it live using Vercel.

## Option 1: Using Vercel CLI (Recommended)

1.  **Install Vercel CLI** (if you haven't already):
    ```bash
    npm i -g vercel
    ```

2.  **Login to Vercel**:
    ```bash
    vercel login
    ```
    Follow the prompts to authorize via your browser.

3.  **Deploy**:
    Run the following command in your project root (`C:\Users\ARSENAL\Desktop\Portfolio`):
    ```bash
    vercel
    ```

4.  **Configuration Prompts**:
    *   **Set up and deploy?** -> `y` (Yes)
    *   **Which scope?** -> Select your personal account
    *   **Link to existing project?** -> `n` (No)
    *   **Project Name:** -> `portfolio` (or keep default `portfolio-rohan-singh`)
    *   **In which directory is your code located?** -> `./` (Press Enter)
    *   **Want to modify these settings?** -> `n` (No, auto-detected settings are correct)

## Option 2: Drag & Drop Deployment

1.  Go to [Vercel Dashboard](https://vercel.com/dashboard).
2.  Click **"Add New..."** -> **"Project"**.
3.  Click **"Import Third-Party Git Repository"** if you pushed to GitHub, OR simply drag and drop the `dist` folder created in your project directory.

## Success! 🚀
Once deployed, Vercel will give you a live URL (e.g., `https://portfolio-rohan.vercel.app`).
