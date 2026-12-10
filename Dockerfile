FROM node:22-bookworm-slim AS build
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm ci
COPY frontend/ ./
RUN npm run build

FROM node:22-bookworm-slim AS dependencies
RUN apt-get update && apt-get install -y --no-install-recommends python3 make g++ && rm -rf /var/lib/apt/lists/*
WORKDIR /app/backend
COPY backend/package*.json ./
RUN npm ci --omit=dev

FROM node:22-bookworm-slim
WORKDIR /app/backend
ENV NODE_ENV=production
ENV HOST=0.0.0.0
COPY --from=dependencies /app/backend ./
COPY backend/server.js ./
COPY --from=build /app/frontend/dist /app/frontend/dist
COPY --from=build /app/frontend/src/app/ /app/frontend/src/app/
COPY Dockerfile /app/Dockerfile
USER node
EXPOSE 3000
CMD ["node", "server.js"]
