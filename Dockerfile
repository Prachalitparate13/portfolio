FROM caddy:2-alpine
COPY public /srv
# Railway provides PORT; 8080 is the local fallback
CMD caddy file-server --root /srv --listen :${PORT:-8080}
