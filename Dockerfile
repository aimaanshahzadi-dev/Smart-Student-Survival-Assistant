FROM python:3.11-slim

WORKDIR /app
RUN apt-get update && apt-get install -y --no-install-recommends g++ && rm -rf /var/lib/apt/lists/*
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
RUN g++ -std=c++17 -O2 cpp/main.cpp -o cpp/student_engine
EXPOSE 10000
CMD ["gunicorn", "--bind", "0.0.0.0:10000", "backend.app:app"]
