
FROM eclipse-temurin:21-jdk

WORKDIR /app

COPY demo/gradlew .
COPY demo/gradle gradle
COPY demo/build.gradle .
COPY demo/settings.gradle .
COPY demo/src src

RUN chmod +x gradlew && ./gradlew bootJar

RUN cp build/libs/*.jar app.jar

EXPOSE 8080

CMD ["java", "-jar", "app.jar"]
