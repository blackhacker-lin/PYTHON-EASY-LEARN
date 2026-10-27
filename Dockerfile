# ==========================================
# STAGE 1: Build the React / Vite Frontend
# ==========================================
FROM node:20-alpine AS frontend-builder
WORKDIR /build/pyquest-frontend

# Install dependencies
COPY pyquest-frontend/package*.json ./
RUN npm install

# Build static assets
COPY pyquest-frontend/ ./
RUN npm run build

# ==========================================
# STAGE 2: Python Backend & Production Server
# ==========================================
FROM python:3.11-slim
WORKDIR /app

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PORT=8000

# Install Python backend dependencies
COPY pyquest-backend/requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt

# Copy FastAPI backend code
COPY pyquest-backend/app ./app

# Copy compiled frontend production assets
COPY --from=frontend-builder /build/pyquest-frontend/dist ./dist

# Railway provides dynamic $PORT at runtime
EXPOSE 8000

CMD ["sh", "-c", "uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000}"]
