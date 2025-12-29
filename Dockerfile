# Use official Playwright image
FROM mcr.microsoft.com/playwright:v1.49.0-jammy

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Create necessary directories
RUN mkdir -p test-results playwright-report logs

# Set environment variables
ENV NODE_ENV=test
ENV CI=true

# Run tests by default
CMD ["npm", "run", "test"]
