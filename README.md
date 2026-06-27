# Enterprise Auth Gateway

A high-security Node.js middleware system implementing Role-Based Access Control (RBAC), JWT authentication, and granular permission management. Designed for microservices architecture with built-in audit logging for compliance.

## Features

- **Secure Authentication**: JWT-based token issuance and validation.
- **Role-Based Access Control (RBAC)**: Granular permission management for Admin, User, and Moderator roles.
- **Audit Logging**: Real-time tracking of all access attempts and sensitive operations for security compliance.
- **Middleware Protection**: Robust middleware to protect sensitive endpoints from unauthorized access.
- **Rate Limiting**: Protection against brute-force attacks.

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Security**: JSON Web Tokens (JWT), bcrypt
- **Database**: MongoDB (or memory-based for demonstration)

## Installation

1. Clone the repository
2. Run `npm install`
3. Configure environment variables (.env file required for secrets)
4. Run `npm start`

## Security Architecture

This system implements a zero-trust architecture where every request is validated. Tokens are signed using HS256, and passwords are hashed using bcrypt with a salt round of 12. Audit logs are generated for every failed authentication attempt and unauthorized access request.

## Author

Developed as part of an enterprise security initiative.