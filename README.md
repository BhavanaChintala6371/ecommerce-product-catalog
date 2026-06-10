# E-Commerce Product Catalog API

A full-featured e-commerce platform built with Spring Boot, featuring product management, shopping cart, and order processing capabilities.

## Features

- **Product Management**: Add, view, search, filter, and manage products
- **User Management**: User registration and profile management
- **Shopping Cart**: Add/remove products, update quantities
- **Order Processing**: Create orders, track order status, cancel orders
- **Advanced Search**: Search by keyword, category, and price range
- **RESTful API**: Clean and professional REST endpoints
- **Database Persistence**: MySQL with Hibernate ORM

## Tech Stack

- **Backend**: Java 17, Spring Boot 3.1.5
- **Database**: MySQL 8.0
- **ORM**: Hibernate JPA
- **Build Tool**: Maven
- **API Testing**: Postman

## Prerequisites

- Java 17 or higher
- Maven 3.8+
- MySQL 8.0+
- Git

## Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/BhavanaChintala6371/ecommerce-product-catalog.git
cd ecommerce-product-catalog
```

### 2. Database Setup

Create a MySQL database:

```sql
CREATE DATABASE ecommerce_db;
```

### 3. Configure Database Connection

Edit `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/ecommerce_db
spring.datasource.username=root
spring.datasource.password=your_password
```

### 4. Build the Project

```bash
mvn clean install
```

### 5. Run the Application

```bash
mvn spring-boot:run
```

The application will start on `http://localhost:8080/api`

## API Endpoints

### Product Endpoints

- `GET /api/products` - Get all products
- `GET /api/products/{id}` - Get product by ID
- `GET /api/products/category/{category}` - Get products by category
- `GET /api/products/search?term=keyword` - Search products
- `GET /api/products/price-range?minPrice=100&maxPrice=500` - Filter by price
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/{id}` - Update product (Admin)
- `DELETE /api/products/{id}` - Delete product (Admin)

### User Endpoints

- `GET /api/users` - Get all users
- `GET /api/users/{id}` - Get user by ID
- `POST /api/users/register` - Register new user
- `PUT /api/users/{id}` - Update user profile
- `DELETE /api/users/{id}` - Delete user

### Cart Endpoints

- `GET /api/cart/{userId}` - Get user's cart
- `POST /api/cart/{userId}/add?productId=1&quantity=2` - Add to cart
- `DELETE /api/cart/{userId}/remove/{productId}` - Remove from cart
- `PUT /api/cart/{userId}/update/{productId}?quantity=3` - Update quantity
- `DELETE /api/cart/{userId}/clear` - Clear cart

### Order Endpoints

- `GET /api/orders` - Get all orders
- `GET /api/orders/{id}` - Get order by ID
- `GET /api/orders/user/{userId}` - Get user's orders
- `POST /api/orders?userId=1&shippingAddress=...` - Create order
- `PUT /api/orders/{id}/status?status=CONFIRMED` - Update order status
- `PUT /api/orders/{id}/cancel` - Cancel order

## Sample API Requests

### Register a User

```bash
curl -X POST http://localhost:8080/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123",
    "fullName": "John Doe",
    "phoneNumber": "9876543210",
    "address": "123 Main St, City"
  }'
```

### Create a Product

```bash
curl -X POST http://localhost:8080/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Laptop",
    "description": "High-performance laptop",
    "price": 999.99,
    "stock": 50,
    "category": "Electronics",
    "imageUrl": "image.jpg",
    "rating": 4.5
  }'
```

### Add Product to Cart

```bash
curl -X POST "http://localhost:8080/api/cart/1/add?productId=1&quantity=2" \
  -H "Content-Type: application/json"
```

### Create an Order

```bash
curl -X POST "http://localhost:8080/api/orders?userId=1&shippingAddress=123%20Main%20St" \
  -H "Content-Type: application/json"
```

## Project Structure

```
src/
├── main/java/com/ecommerce/
│   ├── controller/        # REST Controllers
│   ├── service/           # Business Logic
│   ├── repository/        # Data Access Layer
│   ├── entity/            # JPA Entities
│   ├── dto/               # Data Transfer Objects
│   └── ECommerceApplication.java  # Main Class
└── resources/
    └── application.properties  # Configuration
```

## Database Schema

The application automatically creates tables through Hibernate:

- **products** - Product catalog
- **users** - User accounts
- **carts** - Shopping carts
- **cart_items** - Items in carts
- **orders** - Customer orders
- **order_items** - Items in orders

## Deployment

### Deploy to Railway.app

1. Create account on [Railway.app](https://railway.app)
2. Connect your GitHub repository
3. Add MySQL database in Railway
4. Set environment variables
5. Deploy!

### Deploy to Render.com

1. Create account on [Render.com](https://render.com)
2. Create new Web Service
3. Connect GitHub repository
4. Configure environment variables
5. Deploy!

## Future Enhancements

- [ ] Payment gateway integration (Stripe, PayPal)
- [ ] User authentication with JWT
- [ ] Email notifications
- [ ] Product reviews and ratings
- [ ] Admin dashboard
- [ ] Inventory management
- [ ] Order tracking with SMS

## Testing with Postman

1. Import the API endpoints into Postman
2. Set base URL to `http://localhost:8080/api`
3. Test each endpoint with sample data
4. Document the response formats

## Contributors

- Bhavana Chintala

## License

This project is open source and available under the MIT License.

## Support

For issues and questions, please open a GitHub issue.