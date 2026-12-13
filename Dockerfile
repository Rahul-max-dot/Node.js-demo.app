
# Use Node.js base image
FROM node:24-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies (works without package-lock.json)
RUN npm install --omit=dev

# Copy application source code
COPY src ./src

# Expose application port if your app uses 3000
EXPOSE 3000

# Start application using package.json start script
CMD ["npm", "start"]
