# Product CRUD API

A RESTful API built with **Node.js and Express.js** for managing products. This project implements CRUD (Create, Read, Update, and Delete) operations using in-memory storage.

It allows users to create products, retrieve all products, retrieve individual products by ID, update existing products, and delete products.

## Features

- Create a new product.
- Retrieve all products.
- Retrieve a single product by ID.
- Update an existing product.
- Delete a product.
- Generate unique product IDs using Node.js `crypto.randomUUID()`.
- Validate incoming request data.
- Handle invalid requests and missing products.
- Store product information in memory using a JavaScript array.

## Technologies Used

- Node.js
- Express.js
- JavaScript (ES Modules)
- Postman

## Project Structure

```text
product-crud-api/
│
├── src/
│   ├── controllers/
│   │   └── productController.js
│   │
│   ├── routes/
│   │   └── productRoutes.js
│   │
│   └── middleware/
│       └── errorHandler.js
│
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone [YOUR_REPOSITORY_URL](https://github.com/Iamemmaose/PRODUCT-CRUD-API.git)
```

### 2. Navigate into the project directory

```bash
cd product-crud-api
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

The server runs at:

```text
http://localhost:3000
```

## API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/api/products` | Create a new product |
| GET | `/api/products` | Retrieve all products |
| GET | `/api/products/:id` | Retrieve a product by ID |
| PATCH | `/api/products/:id` | Update an existing product |
| DELETE | `/api/products/:id` | Delete a product |

## API Usage

### 1. Create a Product

**Method:** POST

**Endpoint:** `/api/products`

Request body:

```json
{
  "name": "Samsung Galaxy S25",
  "price": 1200000,
  "description": "Samsung smartphone",
  "category": "Electronics"
}
```

### 2. Get All Products

**Method:** GET

**Endpoint:** `/api/products`

Returns all available products and the total number of products.

### 3. Get a Product by ID

**Method:** GET

**Endpoint:** `/api/products/:id`

Replace `:id` with the unique ID of the product.

### 4. Update a Product

**Method:** PATCH

**Endpoint:** `/api/products/:id`

Request body:

```json
{
  "price": 1500000,
  "description": "Updated Samsung smartphone"
}
```

Only the fields provided in the request are updated. Other product information remains unchanged.

### 5. Delete a Product

**Method:** DELETE

**Endpoint:** `/api/products/:id`

Replace `:id` with the ID of the product you want to delete.

## Validation and Error Handling

The API includes validation to ensure that:

- Product names are provided as non-empty strings.
- Product prices are valid non-negative numbers.
- Descriptions and categories are strings.
- Only permitted fields can be updated.
- At least one field is provided when updating a product.
- Requests for products that do not exist return an appropriate error.

## HTTP Status Codes

| Status Code | Description |
|---|---|
| 200 | Request completed successfully |
| 201 | Product created successfully |
| 400 | Invalid request data |
| 404 | Product or route not found |
| 500 | Internal server error |

## Testing

The API can be tested using [Postman](https://www.postman.com/).

To test the endpoints:

1. Start the development server.
2. Open Postman.
3. Select the appropriate HTTP method.
4. Enter the API endpoint.
5. For POST and PATCH requests, select Body → raw → JSON.
6. Send the request and inspect the response.

## Data Storage

This project uses in-memory storage through a JavaScript array.

No external database is required.

Product data is temporarily stored while the server is running. Restarting the server clears all stored products.

## Project Purpose

This project was developed as part of the **TS Academy Backend Development Training** to demonstrate practical knowledge of Node.js, Express.js, REST API development, routing, controllers, middleware, request validation, and CRUD operations.

---

**Author:** Emmanuel Ose

**GitHub:** [Iamemmaose](https://github.com/Iamemmaose)
