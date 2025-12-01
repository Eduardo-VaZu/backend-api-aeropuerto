# Backend API - Aeropuerto

This is the backend API for the Aeropuerto project.

## Description

This project provides the backend services for the Aeropuerto application, built with Node.js, Express, and Prisma.

## Installation

1.  Clone the repository:
    ```bash
    git clone <repository-url>
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Set up environment variables:
    - Copy `.env.example` to `.env`
    - Update the variables with your configuration.

## Usage

### Development

To run the server in development mode:

```bash
npm run dev
```

### Production

To build and start the server in production mode:

```bash
npm run build
npm start
```

## Scripts

-   `npm run dev`: Runs the server in development mode using `tsx`.
-   `npm run build`: Compiles TypeScript and generates Prisma client.
-   `npm start`: Deploys migrations, seeds the database, and starts the production server.
-   `npm run tsc`: Runs the TypeScript compiler.
