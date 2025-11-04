const fs = require("fs");
const { execSync } = require("child_process");

const dockerfileContent = `
# ---------- Stage 1: Build React App ----------
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# ---------- Stage 2: Serve with NGINX ----------
FROM nginx:stable-alpine
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
`;

// Step 1 — Create Dockerfile
fs.writeFileSync("Dockerfile", dockerfileContent);
console.log("✅ Dockerfile created successfully!");

// Step 2 — Build Docker Image
try {
  console.log("🏗️ Building Docker image...");
  execSync("docker build -t react-app .", { stdio: "inherit" });

  // Step 3 — Run Docker Container
  console.log("🚀 Running Docker container on port 3000...");
  execSync("docker run -d -p 3000:80 react-app", { stdio: "inherit" });
  console.log("🎉 React app is running at http://localhost:3000");
} catch (err) {
  console.error("❌ Error during Docker build or run:", err.message);
}
