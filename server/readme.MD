# Express Backend API

## Installation

```bash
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