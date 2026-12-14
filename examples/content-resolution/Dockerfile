# Standalone demonstration, not the SOLROSOR production image.
FROM python:3.13-slim
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1
WORKDIR /app
COPY content.py test_content.py ./
USER 65532:65532
RUN python -m unittest -v
ENTRYPOINT ["python", "content.py"]
CMD ["uk", "about"]
