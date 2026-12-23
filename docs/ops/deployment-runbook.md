# Deployment Runbook

## Remote Debian Deployment
1. **Prerequisites:** Ensure Node.js, systemd, and OpenSSH are configured on the target Debian server.
2. **Backend/MCP Services:** Deploy service artifacts and configure systemd units.
3. **Connectivity:** Establish and verify SSH access with dedicated execution identities.
4. **Infrastructure:** Configure PostgreSQL and Redis (if required by current release).
5. **Proxy:** Configure reverse proxy (Caddy/Nginx) and TLS certificates.
6. **Permissions:** Apply restrictive service permissions and log rotation.
7. **Monitoring:** Enable health checks and alert thresholds.

## Desktop Deployment
1. **Packaging:** Build the Tauri application for the target Debian environment.
2. **Installation:** Distribute the installation package with secure local configuration setup.
3. **OS Integration:** Ensure integration with OS-level credential storage.
