# Stage 1: Build the Vite React Frontend
FROM node:18-alpine AS build

WORKDIR /app

# Copy frontend package.json and install dependencies
COPY frontend/package*.json ./frontend/
RUN cd frontend && npm install

# Copy frontend source code and build
COPY frontend/ ./frontend/
RUN cd frontend && npm run build

# Stage 2: Build the Node.js Express Backend
FROM node:18-alpine

WORKDIR /app

# Copy backend package.json and install dependencies
COPY backend/package*.json ./backend/
RUN cd backend && npm install --production

# Copy backend source code
COPY backend/ ./backend/

# Copy the built React app from Stage 1
COPY --from=build /app/frontend/dist ./frontend/dist

# Expose port used by Express
EXPOSE 5000

# Start server
CMD ["node", "backend/server.js"]
