pipeline {
  agent { label 'android' }
  options {
    timestamps()
    disableConcurrentBuilds()
    timeout(time: 90, unit: 'MINUTES')
    buildDiscarder(logRotator(numToKeepStr: '10'))
  }
  environment {
    CI = 'true'
  }
  stages {
    stage('Checkout') {
      steps { checkout scm }
    }
    stage('Dependances') {
      steps { sh 'npm ci' }
    }
    stage('Tests') {
      steps {
        sh 'npm run typecheck'
        sh 'npm test -- --coverage'
      }
    }
    stage('SonarQube + Quality Gate') {
      steps {
        withSonarQubeEnv('sonarqube') {
          // Waits for the server-side result and fails the build if the Quality Gate is red.
          sh 'sonar-scanner -Dsonar.qualitygate.wait=true -Dsonar.qualitygate.timeout=600'
        }
      }
    }
    stage('Build Android') {
      steps {
        withCredentials([
          string(credentialsId: 'android-keystore-base64', variable: 'KEYSTORE_B64'),
          string(credentialsId: 'android-keystore-password', variable: 'KEYSTORE_PASSWORD'),
          string(credentialsId: 'sentry-dsn', variable: 'SENTRY_DSN_VALUE'),
          string(credentialsId: 'sentry-auth-token', variable: 'SENTRY_TOKEN_VALUE'),
          string(credentialsId: 'google-maps-api-key', variable: 'MAPS_KEY_VALUE')
        ]) {
          sh '''#!/bin/bash
            set -euo pipefail
            # "none" means the optional value was not provided.
            if [ "$SENTRY_DSN_VALUE" != none ]; then export EXPO_PUBLIC_SENTRY_DSN="$SENTRY_DSN_VALUE"; fi
            if [ "$MAPS_KEY_VALUE" != none ]; then export GOOGLE_MAPS_API_KEY="$MAPS_KEY_VALUE"; fi
            if [ "$SENTRY_TOKEN_VALUE" != none ] && [ "$SENTRY_ORG" != none ]; then
              export SENTRY_AUTH_TOKEN="$SENTRY_TOKEN_VALUE"
            else
              export SENTRY_DISABLE_AUTO_UPLOAD=true
            fi
            export NODE_ENV=production

            npx expo prebuild --platform android --clean --no-install

            trap 'rm -f "$WORKSPACE/upload.keystore"' EXIT
            echo "$KEYSTORE_B64" | base64 -d > "$WORKSPACE/upload.keystore"
            cd android
            export JAVA_HOME="$ANDROID_JAVA_HOME"
            ./gradlew --no-daemon assembleRelease bundleRelease \
              -Dorg.gradle.jvmargs="-Xmx3g -XX:MaxMetaspaceSize=1g" \
              -Pandroid.injected.signing.store.file="$WORKSPACE/upload.keystore" \
              -Pandroid.injected.signing.store.password="$KEYSTORE_PASSWORD" \
              -Pandroid.injected.signing.key.alias=upload \
              -Pandroid.injected.signing.key.password="$KEYSTORE_PASSWORD"
          '''
        }
      }
    }
    stage('Upload S3') {
      steps {
        sh '''
          DEST="s3://$S3_BUCKET/android/$BUILD_NUMBER"
          aws s3 cp android/app/build/outputs/apk/release/app-release.apk    "$DEST/waqt-$BUILD_NUMBER.apk"
          aws s3 cp android/app/build/outputs/bundle/release/app-release.aab "$DEST/waqt-$BUILD_NUMBER.aab"
        '''
      }
    }
  }
}
