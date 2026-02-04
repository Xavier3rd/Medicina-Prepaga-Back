# Medical Appointments - Backend

Back-end for a fictional web application for a prepaid health plan institution. The purpose of this API is to manage affiliates, doctors, and appointment scheduling. This project is part of a final dissertation for a Programming degree at the National University of Hurlingham (UNAHUR), based in Buenos Aires, Argentina.

## Prerequisites

- Docker Desktop
- Docker Compose

## Installation

1. Clone the repository, along with the front-end:
```bash
git clone https://github.com/Xavier3rd/Medicina-Prepaga-Back.git
git clone https://github.com/Xavier3rd/Medicina-Prepaga-Front.git
```

2. Make sure Docker Desktop is running

3. Build and start the containers (first time only):
```bash
docker-compose up --build
```

## Usage

### Start the application

1. Open Docker Desktop

2. Run the containers:
```bash
docker-compose up
```

The API will be available at `http://localhost:3000`

### API Documentation

Once the application is running, you can access the interactive API documentation (Swagger) at:
```
http://localhost:3000/api/docs
```

### Stop the application
```bash
docker-compose down
```

## Technologies Used

- Nest.js
- TypeScript
- PostgreSQL
- Docker
- Docker Compose
- Swagger/OpenAPI

## Database

The application uses PostgreSQL as its database management system, running in a Docker container.

## License

MIT