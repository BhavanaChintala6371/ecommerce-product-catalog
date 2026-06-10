# E-Commerce Product Catalog

Full-stack e-commerce platform with React frontend and Spring Boot backend.

## Project Structure

```
ecommerce-product-catalog/
├── frontend/              # React 18 application
│   ├── src/
│   ├── package.json
│   └── README.md
├── backend/               # Spring Boot 3.1.5 API
│   ├── src/
│   ├── pom.xml
│   └── README.md
└── README.md
```

## Quick Start

### Prerequisites
- Node.js 14+
- Java 17+
- Maven 3.8+
- MySQL 8.0+

### Setup

1. **Clone Repository**
```bash
git clone https://github.com/BhavanaChintala6371/ecommerce-product-catalog.git
cd ecommerce-product-catalog
```

2. **Database Setup**
```sql
CREATE DATABASE ecommerce_db;
```

3. **Backend Setup**
```bash
cd backend
# Update application.properties with DB credentials
mvn clean install
mvn spring-boot:run
```
Backend: http://localhost:8080/api

4. **Frontend Setup**
```bash
cd ../frontend
npm install
# Create .env file
echo "REACT_APP_API_URL=http://localhost:8080/api" > .env
npm start
```
Frontend: http://localhost:3000

## Features

### Frontend (React)
- Product browsing with advanced filters
- User authentication (login/register)
- Shopping cart management
- Checkout & order placement
- Order history & tracking
- Responsive design
- Real-time cart updates

### Backend (Spring Boot)
- RESTful API with 20+ endpoints
- Product management (CRUD)
- User management
- Shopping cart operations
- Order processing
- MySQL database with proper relationships
- Hibernate ORM
- Clean architecture (Controllers → Services → Repositories)

## API Documentation

See [backend/README.md](backend/README.md) for complete API endpoints.

## Technology Stack

### Frontend
- React 18
- React Router v6
- Tailwind CSS
- Axios
- React Icons
- Context API (State Management)

### Backend
- Java 17
- Spring Boot 3.1.5
- Spring Data JPA
- Hibernate
- MySQL 8.0
- Maven
- Lombok

### Database
- MySQL 8.0+
- 6 normalized tables
- Proper relationships & constraints

## Deployment

### Frontend (Vercel)
```bash
npm run build
# Deploy build/ to Vercel
```

### Backend (Railway/Render)
- Push to GitHub
- Connect to Railway/Render
- Set environment variables
- Auto-deploy!

## Project Stats

- **Frontend Files**: 15+ components & pages
- **Backend Files**: 28 Java classes
- **Database Tables**: 6
- **API Endpoints**: 20+
- **Lines of Code**: 2500+

## Contributors

- Bhavana Chintala

## License

MIT License
