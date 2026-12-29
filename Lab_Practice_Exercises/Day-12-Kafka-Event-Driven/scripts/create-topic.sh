#!/usr/bin/env bash
set -euo pipefail

CONTAINER_NAME="${1:-day12-kafka}"
TOPIC_NAME="student-events"
BOOTSTRAP_SERVER="localhost:9092"

echo "Creating Kafka topic '${TOPIC_NAME}' in container '${CONTAINER_NAME}'..."
docker exec -it "${CONTAINER_NAME}" /opt/kafka/bin/kafka-topics.sh \
  --create \
  --if-not-exists \
  --topic "${TOPIC_NAME}" \
  --bootstrap-server "${BOOTSTRAP_SERVER}" \
  --partitions 3 \
  --replication-factor 1

echo ""
echo "Listing topics:"
docker exec -it "${CONTAINER_NAME}" /opt/kafka/bin/kafka-topics.sh \
  --list \
  --bootstrap-server "${BOOTSTRAP_SERVER}"

echo ""
echo "Describing topic '${TOPIC_NAME}':"
docker exec -it "${CONTAINER_NAME}" /opt/kafka/bin/kafka-topics.sh \
  --describe \
  --topic "${TOPIC_NAME}" \
  --bootstrap-server "${BOOTSTRAP_SERVER}"
