# 1. Use Node.js base image
FROM node:20-alpine AS build

# 2. Set working directory
WORKDIR /app

# 3. Copy package files
COPY package.json package-lock.json ./

# 4. Install dependencies
RUN npm install

# 5. Copy source code
COPY . .

# 6. Build application for production
RUN npm run build


# -------- Production Stage --------
FROM node:20-alpine

# 7. Install serve to host static files
RUN npm install -g serve

# 8. Set working directory
WORKDIR /app

# 9. Copy build output from previous stage
COPY --from=build /app/dist ./dist

# 10. Expose port 3000
EXPOSE 3000

# 11. Health check
HEALTHCHECK --interval=10s --timeout=5s --retries=3 \
  CMD wget -qO- http://localhost:3000/health || exit 1

# 12. Serve the app
CMD ["serve", "-s", "dist", "-l", "3000"]
