# Jenkins inbound agent for Expo / React Native Android builds: JDK 21 (Jenkins agent) + JDK 17 (Gradle), Node 22, Android SDK, AWS CLI, sonar-scanner.
FROM jenkins/inbound-agent:latest-bookworm-jdk21
USER root

ARG ACCEPT_ANDROID_LICENSES=no
ARG ANDROID_CMDLINE_TOOLS=13114758
ARG SONAR_SCANNER_VERSION=7.2.0.5079

ENV ANDROID_JAVA_HOME=/usr/lib/jvm/java-17-openjdk-amd64
ENV ANDROID_HOME=/opt/android-sdk
ENV ANDROID_SDK_ROOT=/opt/android-sdk
ENV PATH=$PATH:/opt/android-sdk/cmdline-tools/latest/bin:/opt/android-sdk/platform-tools:/opt/sonar-scanner/bin

RUN test "$ACCEPT_ANDROID_LICENSES" = "yes" \
 || { echo "Read the Android SDK licence, then rebuild with --build-arg ACCEPT_ANDROID_LICENSES=yes"; exit 1; }

RUN apt-get update \
 && apt-get install -y --no-install-recommends ca-certificates curl unzip xz-utils git openjdk-17-jdk-headless \
 && curl -fsSL https://deb.nodesource.com/setup_22.x | bash - \
 && apt-get install -y --no-install-recommends nodejs \
 && rm -rf /var/lib/apt/lists/*

RUN curl -fsSLo /tmp/cmd.zip "https://dl.google.com/android/repository/commandlinetools-linux-${ANDROID_CMDLINE_TOOLS}_latest.zip" \
 && mkdir -p "$ANDROID_HOME/cmdline-tools" \
 && unzip -q /tmp/cmd.zip -d "$ANDROID_HOME/cmdline-tools" \
 && mv "$ANDROID_HOME/cmdline-tools/cmdline-tools" "$ANDROID_HOME/cmdline-tools/latest" \
 && yes | sdkmanager --licenses >/dev/null \
 && sdkmanager "platform-tools" "platforms;android-36" "build-tools;36.0.0" \
               "ndk;27.1.12297006" "cmake;3.22.1" >/dev/null \
 && chown -R jenkins:jenkins "$ANDROID_HOME" \
 && rm /tmp/cmd.zip

RUN curl -fsSLo /tmp/aws.zip https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip \
 && unzip -q /tmp/aws.zip -d /tmp && /tmp/aws/install \
 && curl -fsSLo /tmp/sonar.zip "https://binaries.sonarsource.com/Distribution/sonar-scanner-cli/sonar-scanner-cli-${SONAR_SCANNER_VERSION}-linux-x64.zip" \
 && unzip -q /tmp/sonar.zip -d /opt && mv /opt/sonar-scanner-* /opt/sonar-scanner \
 && rm -rf /tmp/aws /tmp/aws.zip /tmp/sonar.zip

# Some Expo modules need build-tools 35. Installing it here avoids a download during every build.
RUN timeout 600 sdkmanager "build-tools;35.0.0" >/dev/null && chown -R jenkins:jenkins "$ANDROID_HOME/build-tools"

# Gradle from the official image: avoids a slow download by the wrapper on every new agent.
COPY --from=gradle:8.14.3-jdk17 /opt/gradle /opt/gradle
ENV PATH=$PATH:/opt/gradle/bin

USER jenkins
