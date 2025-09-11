# Vite React App

## Installation

```bash
cd client
npm install
```

## Run the application

```bash
npm run dev
```

The app will run on [http://localhost:5173](http://localhost:5173)

## Configuration

The app uses a constant file in `src/` with:
```javascript
export const BASE_URL = "http://localhost:3000/api";
```

Change the `BASE_URL` if needed for your environment.













# Express Backend API

## Installation

```bash
cd server
npm install
```

## Configuration

Create a `.env` file in the root directory with:

```
DATABASE_URL=your_database_url
PORT=port_number
SECRET=your_secret_key
```

## Database Setup

```bash
npx prisma generate
npx prisma migrate dev
```

## Run the application

```bash
npm run dev
```

The API will run on the port specified in your `.env` file.

## Database

This app uses Prisma with MySQL. Update the `DATABASE_URL` in `.env` with your MySQL connection string.
