# Node.js Application – Docker & CI/CD Automation on AWS EC2

## Project Overview

This project demonstrates how to containerize a Node.js application using Docker and automate the build and deployment process using GitHub Actions, Docker Hub, and AWS EC2.

The objective is to implement a CI/CD pipeline that automatically builds a Docker image and deploys the updated application to an AWS EC2 instance whenever new code is pushed to GitHub.

## Technologies Used

- **Node.js** – Backend application
- **Docker** – Application containerization
- **Docker Hub** – Docker image registry
- **Git & GitHub** – Source code management
- **GitHub Actions** – CI/CD automation
- **AWS EC2** – Cloud deployment
- **Linux** – Server administration

## Project Architecture

```text
Developer
    |
    v
GitHub Repository
    |
    v
GitHub Actions
    |
    v
Install Dependencies
    |
    v
Run Automated Tests
    |
    v
Build Docker Image
    |
    v
Push Image to Docker Hub
    |
    v
AWS EC2 Instance
    |
    v
Pull Latest Docker Image
    |
    v
Run Docker Container
    |
    v
Node.js Application
```

## Project Structure

```text
Node.js-demo.app/
│
├── .github/
│   └── workflows/
│       └── ci-cd.yml
│
├── src/
│   ├── app.js
│   └── server.js
│
├── tests/
│   └── app.test.js
│
├── .dockerignore
├── Dockerfile
├── package.json
├── package-lock.json
└── README.md
```

## Dockerfile

The application uses Node.js 24 Alpine as its base image.

```dockerfile
FROM node:24-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install --omit=dev

COPY src ./src

EXPOSE 3000

CMD ["npm", "start"]
```

## Build Docker Image

Build the Docker image locally:

```bash
docker build -t demo-image:latest .
```

Verify the image:

```bash
docker images
```

## Run Docker Container

```bash
docker run -d \
  --name demo-app \
  -p 3000:3000 \
  demo-image:latest
```

Check running containers:

```bash
docker ps
```

## Access Container Shell

```bash
docker exec -it demo-app /bin/sh
```

Exit the container:

```bash
exit
```

## Docker Hub Integration

Login to Docker Hub:

```bash
docker login
```

Tag the Docker image:

```bash
docker tag demo-image:latest YOUR_DOCKERHUB_USERNAME/nodejs-demo:latest
```

Push the image:

```bash
docker push YOUR_DOCKERHUB_USERNAME/nodejs-demo:latest
```

## AWS EC2 Deployment

1. Launch an AWS EC2 Linux instance.
2. Connect to the instance using SSH.
3. Install and start Docker.
4. Login to Docker Hub.
5. Pull the application image.
6. Run the Docker container.

Pull the image:

```bash
docker pull YOUR_DOCKERHUB_USERNAME/nodejs-demo:latest
```

Run the application:

```bash
docker run -d \
  --name demo-app \
  -p 3000:3000 \
  YOUR_DOCKERHUB_USERNAME/nodejs-demo:latest
```

Access the application using:

```text
http://YOUR_EC2_PUBLIC_IP:3000
```

Ensure the EC2 security group allows the required inbound traffic.

## GitHub Actions CI/CD

The GitHub Actions workflow automates:

1. Source code checkout.
2. Node.js environment setup.
3. Dependency installation.
4. Automated testing.
5. Docker image creation.
6. Docker Hub image publishing.
7. EC2 deployment (when the deployment stage is configured).

## GitHub Secrets

Configure these secrets in:

GitHub Repository → Settings → Secrets and variables → Actions.

| Secret | Purpose |
|---|---|
| DOCKERHUB_USERNAME | Docker Hub username |
| DOCKERHUB_TOKEN | Docker Hub access token |
| EC2_HOST | EC2 public IP or DNS |
| EC2_USER | EC2 login username |
| EC2_SSH_KEY | EC2 SSH private key |

Never expose passwords, access tokens, or private SSH keys in source code.

## Useful Docker Commands


# List Docker images
docker images

# List running containers
docker ps

# List all containers
docker ps -a

#
