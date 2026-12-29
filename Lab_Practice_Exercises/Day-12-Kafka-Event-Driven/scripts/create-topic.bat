@echo off
setlocal
set CONTAINER_NAME=day12-kafka
if not "%~1"=="" set CONTAINER_NAME=%~1
set TOPIC_NAME=student-events
set BOOTSTRAP_SERVER=localhost:9092

echo Creating Kafka topic '%TOPIC_NAME%' in container '%CONTAINER_NAME%'...
docker exec %CONTAINER_NAME% /opt/kafka/bin/kafka-topics.sh ^
  --create ^
  --if-not-exists ^
  --topic %TOPIC_NAME% ^
  --bootstrap-server %BOOTSTRAP_SERVER% ^
  --partitions 3 ^
  --replication-factor 1

echo.
echo Listing topics:
docker exec %CONTAINER_NAME% /opt/kafka/bin/kafka-topics.sh ^
  --list ^
  --bootstrap-server %BOOTSTRAP_SERVER%

echo.
echo Describing topic '%TOPIC_NAME%':
docker exec %CONTAINER_NAME% /opt/kafka/bin/kafka-topics.sh ^
  --describe ^
  --topic %TOPIC_NAME% ^
  --bootstrap-server %BOOTSTRAP_SERVER%
