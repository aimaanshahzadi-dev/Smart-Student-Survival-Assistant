SMART STUDENT SURVIVAL ASSISTANT - ONLINE DEPLOYMENT PACKAGE

This package is prepared for deployment as a Docker Web Service on Render.

1. Upload the contents of this folder to a GitHub repository (not the ZIP file itself).
2. On Render choose New + > Web Service, connect that GitHub repository.
3. Select Docker as the runtime/environment and deploy.
4. When deployment succeeds, Render shows the public https://....onrender.com URL.

Important: Render free services can sleep when idle. The SQLite database on a free instance may reset when the service is redeployed/restarted. Do not enter sensitive personal information.
