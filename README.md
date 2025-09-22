# URL Shortener

A modern URL shortener built with Node.js, Express, Drizzle ORM, and PostgreSQL. This application allows users to create short URLs, manage them, and redirect to original URLs.

## 🚀 Features

- **User Authentication**: JWT-based authentication system
- **URL Shortening**: Create short, unique URLs using nanoid
- **URL Management**: Track and manage your shortened URLs
- **Database Integration**: PostgreSQL with Drizzle ORM
- **Docker Support**: Easy deployment with Docker Compose
- **Input Validation**: Zod-based request validation
- **Error Handling**: Comprehensive error handling with user-friendly messages

## 📋 Prerequisites

- Docker and Docker Compose
- Node.js (for local development)
- PostgreSQL (if running without Docker)

## 🛠️ Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM
- **Authentication**: JWT (jsonwebtoken)
- **Validation**: Zod
- **ID Generation**: nanoid
- **Containerization**: Docker, Docker Compose

## 🐳 Quick Start with Docker

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd url-shortner
```

### 2. Environment Setup

Create a `.env` file in the root directory:

```env
# Database Configuration
DATABASE_URL=postgresql://postgres:admin@localhost:5432/url_shortener

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-here-make-it-long-and-random

# Server Configuration
PORT=8000
BASE_URL=http://localhost:8000

# Optional: Development settings
NODE_ENV=development
```

### 3. Start the Application

```bash
# Start PostgreSQL database
docker-compose up -d db

# Install dependencies
yarn install

# Generate database migrations
yarn db:generate

# Push schema to database
yarn db:push

# Start the application
yarn dev
```

The application will be available at `http://localhost:8000`

## 🗄️ Database Setup

### Using Docker Compose (Recommended)

The `docker-compose.yml` file includes a PostgreSQL database:

```yaml
services:
  db:
    image: postgres
    restart: always
    ports:
      - 5432:5432
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: admin
      POSTGRES_DB: url_shortener
    volumes:
      - db_data:/var/lib/postgresql/data
```

### Database Commands

```bash
# Generate migration files
yarn db:generate

# Push schema changes to database
yarn db:push

# Run migrations
yarn db:migrate

# Open Drizzle Studio (database GUI)
yarn db:studio
```

## 📁 Project Structure

```
src/
├── db/
│   ├── index.js          # Database connection
│   └── schema.js         # Database schema definitions
├── middleware/
│   └── auth.middleware.js # JWT authentication middleware
├── routes/
│   ├── signup.route.js   # User registration and login
│   └── url.route.js      # URL shortening and redirect
├── services/
│   ├── user.service.js   # User-related database operations
│   └── url.service.js    # URL-related database operations
├── util/
│   ├── shortCode.js      # Short code generation utilities
│   ├── token.js          # JWT token utilities
│   └── passwordHashing.js # Password hashing utilities
├── validations/
│   ├── request.validation.js # Request validation schemas
│   └── token.validation.js   # Token validation schemas
└── index.js              # Main application entry point
```

## 🔧 Environment Variables

### Required Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://postgres:admin@localhost:5432/url_shortener` |
| `JWT_SECRET` | Secret key for JWT token signing | `your-super-secret-jwt-key-here` |
| `PORT` | Server port | `8000` |
| `BASE_URL` | Base URL for short links | `http://localhost:8000` |

### Optional Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment mode | `development` |

## 🚀 API Endpoints

### Authentication

#### Register User
```http
POST /user/signup
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login User
```http
POST /user/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### URL Management

#### Create Short URL
```http
POST /url/shorten
Authorization: Bearer <your-jwt-token>
Content-Type: application/json

{
  "url": "https://example.com/very-long-url"
}
```

#### Redirect to Original URL
```http
GET /url/{shortCode}
```

## 🐳 Docker Commands

### Development

```bash
# Start only the database
docker-compose up -d db

# View database logs
docker-compose logs db

# Stop the database
docker-compose down
```

### Production

```bash
# Build and start all services
docker-compose up -d

# View all logs
docker-compose logs -f

# Stop all services
docker-compose down
```

## 🛠️ Development Commands

```bash
# Install dependencies
yarn install

# Start development server
yarn dev

# Start production server
yarn start

# Generate database migrations
yarn db:generate

# Push schema to database
yarn db:push

# Run database migrations
yarn db:migrate

# Open Drizzle Studio
yarn db:studio
```

## 🔒 Security Features

- **Password Hashing**: Secure password storage with salt
- **JWT Authentication**: Stateless authentication
- **Input Validation**: Comprehensive request validation
- **Environment Variables**: Sensitive data protection
- **SQL Injection Protection**: Drizzle ORM parameterized queries

## 📊 Database Schema

### Users Table
- `id` (UUID, Primary Key)
- `firstName` (VARCHAR)
- `lastName` (VARCHAR)
- `email` (VARCHAR, Unique)
- `password` (TEXT)
- `salt` (TEXT)
- `createdAt` (TIMESTAMP)
- `updatedAt` (TIMESTAMP)

### URLs Table
- `id` (UUID, Primary Key)
- `shortCode` (VARCHAR, Unique)
- `targetUrl` (TEXT)
- `userId` (UUID, Foreign Key)
- `createdAt` (TIMESTAMP)
- `updatedAt` (TIMESTAMP)

## 🐛 Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Ensure PostgreSQL is running
   - Check `DATABASE_URL` in `.env`
   - Verify database credentials

2. **JWT Secret Error**
   - Ensure `JWT_SECRET` is set in `.env`
   - Use a long, random secret key

3. **Port Already in Use**
   - Change `PORT` in `.env`
   - Kill existing processes on the port

4. **Docker Issues**
   - Ensure Docker is running
   - Check `docker-compose.yml` syntax
   - View logs with `docker-compose logs`

### Database Issues

```bash
# Reset database
docker-compose down -v
docker-compose up -d db

# Check database connection
yarn db:studio
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the ISC License.

## 🆘 Support

If you encounter any issues:

1. Check the troubleshooting section
2. Review the logs: `docker-compose logs`
3. Ensure all environment variables are set
4. Verify database connectivity

---

**Happy URL Shortening!** 🎉
