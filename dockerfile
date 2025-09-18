# -----------------------------
# Stage 1: Build React frontend
# -----------------------------
FROM node:22-alpine AS client-builder
WORKDIR /app

# Copy package.json and package-lock.json to install deps
COPY client/package*.json ./client/
RUN cd client && npm install --legacy-peer-deps

# Copy all frontend source code
COPY client ./client
RUN cd client && npm run build

# -----------------------------
# Stage 2: Build backend (TypeScript)
# -----------------------------
FROM node:22-alpine AS server-builder
WORKDIR /app

# Copy package.json and package-lock.json
COPY server/package*.json ./server/

# Install all dependencies (including dev for TS)
RUN cd server && npm install --legacy-peer-deps

# Copy backend source code
COPY server ./server

# Build TypeScript
RUN cd server && npm run build   # tsc now exists

# -----------------------------
# Stage 3: Production image
# -----------------------------
FROM node:22-alpine
WORKDIR /app/server

# Copy backend package.json and package-lock.json
COPY server/package*.json ./

# Install runtime dependencies
RUN npm install --legacy-peer-deps

# Copy backend build
COPY --from=server-builder /app/server/dist ./dist

# Copy frontend build
COPY --from=client-builder /app/client/dist ./client/dist

# Expose port
EXPOSE 8080

# Start backend
CMD ["node", "dist/index.js"]