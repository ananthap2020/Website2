# Cyberjeet Portfolio

React + Vite portfolio application containerized with Docker and automated with GitHub Actions CI/CD.

---

## 🐳 Docker Setup

### Local Run with Docker Compose
```bash
docker compose up -d --build
```
Access the application at `http://localhost:8088`.

### Manual Docker Build & Run
```bash
docker build -t cyberjeet-portfolio .
docker run -d -p 8088:80 --name cyberjeet_portfolio cyberjeet-portfolio
```

---

## 🚀 CI/CD Pipeline (GitHub Actions Self-Hosted Runner)

The workflow [.github/workflows/deploy.yml](.github/workflows/deploy.yml) automatically runs on every push to `main` or `master`:
1. **CI**: Checks out the code and validates the build (`npm run build`).
2. **CD**: Triggers on your on-premise **self-hosted runner**, writes configuration, and runs `docker compose up -d --build` directly on your server.

> [!NOTE]
> Since the runner runs directly on your on-premise server, you **do not need** to expose SSH port 22 or provide `SERVER_HOST`, `SERVER_USER`, `SERVER_SSH_KEY`, or `SERVER_DEPLOY_PATH`.

### Optional GitHub Secrets

Go to **Repository / Organization Settings** > **Secrets and variables** > **Actions** and add (if using EmailJS):

| Secret Name | Description | Example |
| :--- | :--- | :--- |
| `VITE_EMAILJS_SERVICE_ID` | (Optional) EmailJS service ID | `service_vve7hfm` |
| `VITE_EMAILJS_TEMPLATE_ID` | (Optional) EmailJS template ID | `template_k2q1ssn` |
| `VITE_EMAILJS_PUBLIC_KEY` | (Optional) EmailJS public key | `azApqt2hi6kvX9rQj` |

### Server Prerequisites (Runner Host)
Ensure your on-premise runner machine has:
1. **Docker & Docker Compose** installed (`docker compose version`).
2. The user running the GitHub runner belongs to the `docker` group:
   ```bash
   sudo usermod -aG docker $USER
   newgrp docker
   ```
3. The GitHub Actions runner service installed and running (`sudo ./svc.sh status`).
