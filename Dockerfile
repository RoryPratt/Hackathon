# Build the React app
FROM node:20-alpine AS build
WORKDIR /hackathon

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

# Serve built files with nginx
FROM nginx:alpine

# Vite outputs to dist, CRA outputs to build
COPY --from=build /hackathon/dist /usr/share/nginx/html

EXPOSE 80