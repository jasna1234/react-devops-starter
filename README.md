# React DevOps Starter

A small React task tracker created for practising a basic DevOps workflow.

## 1. Run locally

Install Node.js 20 or later, then run:

```bash
npm install
npm run dev
```

Open the local URL printed in the terminal (usually http://localhost:5173).

## 2. Create and run a Docker container

Build the image:

```bash
docker build -t react-devops-starter .
```

Run the container:

```bash
docker run -d --name react-task-app -p 8080:80 react-devops-starter
```

Open http://localhost:8080.

Stop and remove it:

```bash
docker stop react-task-app
docker rm react-task-app
```

## 3. Use Docker Compose

```bash
docker compose up --build -d
docker compose ps
docker compose logs
docker compose down
```

Open http://localhost:8080.

## 4. Practise the CI pipeline

1. Create a Git repository and push this project to GitHub.
2. Keep the default branch named `main`.
3. The workflow in `.github/workflows/ci.yml` runs on pushes and pull requests to `main`.
4. Open the repository's **Actions** tab to see the install and build steps.

## Suggested learning order

1. Run the React app locally.
2. Explore the files in `src/`.
3. Build and run the Docker image.
4. Try Docker Compose.
5. Push a small code change to GitHub and observe the Actions workflow.
6. As a next step, practise publishing the Docker image to a container registry and deploying it to a server.

This is a learning starter, not a production-hardened deployment.
