FROM python:3.11-slim

WORKDIR /app

# The agent uses psutil mapping to host processes.
# In a real environment, this would run directly on the host, not Docker,
# but containerized here for demonstration purposes.

COPY requirements.txt .
# Create a dummy requirements for the agent since it doesn't need all backend deps
RUN echo "requests\npsutil" > requirements.txt
RUN pip install --no-cache-dir -r requirements.txt

COPY agent.py .

CMD ["python", "agent.py"]
