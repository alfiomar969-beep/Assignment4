# Assignment 4

This project contains the three requested parts:

- `diagrams/`: Musicana ERD Mermaid source and PNG image.
- `part2/`: relational mapping for the User/Product ERD.
- `config/`, `routes/`, `controllers/`, `database/`, `server.js`: the retail-store Express/MySQL API.
- `bonus.txt`: MySQL solution for LeetCode Customer Who Visited but Did Not Make Any Transactions.

## 1. Install dependencies

Run this inside `assignment4`:

```powershell
cd "C:\Users\USER\Desktop\New folder (2)\El-Shatra\assignment4"
npm install
```

## 2. Configure MySQL

1. Start MySQL.
2. Copy `.env.example` to `.env`.
3. Set `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, and `PORT`.
4. The MySQL user in `DB_USER` needs permission to create the configured database.

Example `.env`:

```text
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=retail_store
PORT=3000
```

The schema can also be created manually:

```powershell
mysql -u root -p < database\schema.sql
```

## 3. Run the project

```powershell
npm start
```

Initialize the idempotent sample data by opening:

```text
POST http://localhost:3000/api/reports/init
```

Or run:

```powershell
npm run init-db
```

## API endpoints

### Products

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/products` | Create product |
| GET | `/api/products` | Retrieve all products |
| GET | `/api/products/:id` | Retrieve product by ID |
| PUT | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |
| PATCH | `/api/products/bread/price` | Set Bread price to 25.00 |
| DELETE | `/api/products/special/eggs` | Delete Eggs |

### Suppliers

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/suppliers` | Create supplier |
| GET | `/api/suppliers` | Retrieve all suppliers |
| GET | `/api/suppliers/:id` | Retrieve supplier by ID |
| PUT | `/api/suppliers/:id` | Update supplier |
| DELETE | `/api/suppliers/:id` | Delete supplier |

### Sales

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/sales` | Record sale |
| GET | `/api/sales` | Retrieve all sales |
| GET | `/api/sales/product/:productId` | Retrieve sales for a product |

### Database modifications

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/reports/database/category` | Add Category column |
| DELETE | `/api/reports/database/category` | Remove Category column |
| PATCH | `/api/reports/database/contact-number` | Change ContactNumber to VARCHAR(15) |
| PATCH | `/api/reports/database/product-name-not-null` | Set ProductName to NOT NULL |

### Reports and initialization

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/reports/init` | Insert duplicate-safe sample data |
| GET | `/api/reports/total-quantity-sold` | Total quantity sold by product |
| GET | `/api/reports/highest-stock` | Product with highest stock |
| GET | `/api/reports/suppliers-starting-with-f` | Suppliers beginning with F |
| GET | `/api/reports/products-never-sold` | Products with no sales |
| GET | `/api/reports/sales` | Sales joined with product names |

## Postman testing

Use base URL `http://localhost:3000`.

Examples:

Create a supplier:

```json
POST /api/suppliers
{
  "SupplierName": "FreshFoods",
  "ContactNumber": "01001234567"
}
```

Create a product:

```json
POST /api/products
{
  "ProductName": "Milk",
  "Price": 15.00,
  "StockQuantity": 50,
  "SupplierID": 1
}
```

Record a sale:

```json
POST /api/sales
{
  "ProductID": 1,
  "QuantitySold": 2,
  "SaleDate": "2025-05-20"
}
```

Update and delete operations use the same JSON convention as creation.

## MySQL user permissions

Open `database/user_permissions.sql`, replace `<strong_password>`, then run it as a MySQL administrator:

```powershell
mysql -u root -p < database\user_permissions.sql
```

The script grants SELECT, INSERT, and UPDATE, revokes UPDATE, and grants DELETE only for `retail_store.Sales`.

## Assignment checklist

- [x] Musicana ERD requirements represented.
- [x] Mermaid ERD source and PNG diagram.
- [x] Part 2 relational mapping and phone multivalued attribute handling.
- [x] MySQL database and foreign-key tables.
- [x] Product and supplier CRUD.
- [x] Sales management.
- [x] Actual database ALTER TABLE endpoints.
- [x] Duplicate-safe initialization data.
- [x] Bread/Eggs required operations.
- [x] Required reporting queries.
- [x] Separate MySQL permission script.
- [x] Bonus solution file.
