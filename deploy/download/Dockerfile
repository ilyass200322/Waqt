# Small web server that offers the APK produced by the pipeline.
FROM nginxinc/nginx-unprivileged:1.28-alpine
COPY default.conf /etc/nginx/conf.d/default.conf
COPY index.html waqt.apk /usr/share/nginx/html/
