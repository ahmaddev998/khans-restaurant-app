FROM nginx:1.27-alpine

# Create a dedicated non-root user/group to run the process as
RUN addgroup -g 1001 -S appgroup \
    && adduser -u 1001 -S appuser -G appgroup

# Remove default content and default config
RUN rm -rf /usr/share/nginx/html/* /etc/nginx/conf.d/default.conf

# Bring in our hardened config and site files
COPY nginx.conf /etc/nginx/nginx.conf
COPY index.html style.css script.js /usr/share/nginx/html/

# Nginx needs write access to these paths even in unprivileged mode
RUN chown -R appuser:appgroup /usr/share/nginx/html /var/cache/nginx /tmp \
    && touch /tmp/nginx.pid \
    && chown appuser:appgroup /tmp/nginx.pid

USER appuser

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD wget --no-verbose --tries=1 --spider http://localhost:8080/ || exit 1

CMD ["nginx", "-g", "daemon off;"]
