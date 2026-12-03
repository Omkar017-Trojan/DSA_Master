FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install --production

# Copy source code
COPY . .

# Build if needed
RUN npm run build 2>/dev/null || echo "No build step required"

# Expose port
EXPOSE 10000

# Start server
CMD ["npm", "start"]