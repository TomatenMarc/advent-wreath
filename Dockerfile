FROM nginx:alpine
COPY index.html style.css app.js advent.js /usr/share/nginx/html/
EXPOSE 80
