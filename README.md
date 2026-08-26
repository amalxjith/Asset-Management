# Asset Management System

A web-based **Asset Management System** built with Node.js, Express, PostgreSQL, Sequelize ORM, and Pug. The application helps organizations manage company assets throughout their lifecycle — from purchase and stock availability to issue, return, repair, and scrapping.

## Overview

The Asset Management System provides a centralized way to manage:

* Employees
* Asset categories
* Company assets
* Available stock
* Asset issue and return operations
* Scrapped assets
* Complete asset history

The system is designed to help track assets assigned to employees and understand how company assets are being utilized throughout their lifecycle.

---

## Features

### Employee Master

Manage employees across the organization.

* Add employees
* Edit employee information
* View employee details
* Search employees
* Filter employees by active/inactive status
* Store employee code, email, designation, and status

### Asset Master

Manage all company assets.

* Add assets
* Edit asset information
* View asset details
* Search assets
* Identify assets using unique IDs
* Identify assets using serial numbers
* Associate assets with asset categories
* Track asset branch
* Track asset model and price
* Track current asset status

### Asset Category Master

Manage hardware and equipment categories.

Examples include:

* Laptop
* Desktop
* Mobile
* Tablet
* Monitor
* Printer
* Keyboard
* Mouse

Categories can be used to classify assets throughout the system.

### Stock View

Provides a bird's-eye view of assets currently available in stock.

The stock view provides:

* Branch-wise asset totals
* Total number of available assets
* Total value of available assets
* Branch-wise stock value
* Overall total value in the table footer

Only assets currently marked as `available` are considered stock.

### Issue Asset

Assets can be issued to employees.

When an asset is issued:

* The asset is associated with an employee
* The asset status is updated
* An `issued` event is recorded in asset history

Example:

```text
Issued to James Anderson
```

### Return Asset

Employees can return assigned assets.

The return process records:

* Employee
* Asset
* Return event
* Reason/remark

Examples of return reasons include:

* Upgrade
* Repair
* Resignation

The event is recorded in the asset history.

### Scrap Asset

Assets that are obsolete or no longer usable can be scrapped.

When an asset is scrapped:

* Its status is changed to `scrapped`
* A `scrapped` history event is recorded
* The asset is excluded from normal asset/stock views
* The asset remains available through historical/reporting data

### Asset History

Provides the complete lifecycle of an asset.

History can include events such as:

```text
Purchased
Issued
Returned
Scrapped
```

This makes it possible to understand an asset's utilization from purchase through the end of its lifecycle.

---

## Screenshots

### Asset Management

Main asset management screen for viewing and managing company assets.

![Asset Management](screenshots/asset-management.png)

### Asset List

Asset list showing asset information including category, serial number, branch, status, and search functionality.

![Asset List](screenshots/asset-list.png)

### Add Asset

Form for adding a new asset to the asset management system.

![Add Asset](screenshots/asset-create.png)

### Asset Stock

Stock overview showing available assets grouped by branch along with total stock value.

![Asset Stock](screenshots/asset-stock.png)

### Asset History

Asset history screen showing the lifecycle of assets, including purchase, issue, return, and scrap events.

![Asset History](screenshots/asset-history.png)

### Issue Asset

Screen for issuing an available asset to an employee.

![Issue Asset](screenshots/asset-issue.png)

### Return Asset

Screen for returning an assigned asset from an employee and capturing the reason for return.

![Return Asset](screenshots/asset-return.png)

### Scrap Asset

Screen for marking an obsolete asset as scrapped.

![Scrap Asset](screenshots/asset-scrap.png)

### Employee Management

Employee management screen for viewing, searching, and managing employees.

![Employee Management](screenshots/employee-list.png)

### Add Employee

Form for adding a new employee with employee details, designation, and status.

![Add Employee](screenshots/employee-add.png)

---

## Technology Stack

| Technology        | Purpose                        |
| ----------------- | ------------------------------ |
| Node.js           | JavaScript runtime             |
| Express.js        | Web application framework      |
| PostgreSQL        | Relational database            |
| Sequelize         | ORM and database management    |
| Pug               | Server-side HTML templating    |
| Bootstrap 5       | UI framework                   |
| CSS               | Custom styling                 |
| DataTables        | Interactive data tables        |
| Express Validator | Request validation             |
| Helmet            | HTTP security headers          |
| Morgan            | HTTP request logging           |
| Winston           | Application logging            |
| CORS              | Cross-origin resource handling |
| Nodemon           | Development server             |

---

## Architecture

The application follows a layered architecture:

```text
Browser
   │
   ▼
Routes
   │
   ▼
Controllers
   │
   ▼
Services
   │
   ▼
Sequelize Models
   │
   ▼
PostgreSQL
```

### Routes

Routes define the application's HTTP endpoints and forward requests to controllers.

### Controllers

Controllers handle incoming requests and responses.

### Services

Business logic and database operations are handled in the service layer.

### Models

Sequelize models represent the application's database entities and relationships.

### Views

Pug templates are used to render the application's server-side UI.

---

## Project Structure

```text
asset-management/
│
├── config/
│   ├── config.js
│   ├── config.json
│   ├── database.js
│   └── logger.js
│
├── controllers/
│   ├── assets.controller.js
│   ├── assets_history.controller.js
│   └── employees.controller.js
│
├── helpers/
│   └── constants.js
│
├── middleware/
│   └── validate.js
│
├── migrations/
│   ├── 20260707145646-create-employees.js
│   ├── 20260708030759-create-asset_categories.js
│   ├── 20260708040218-create-asset.js
│   └── 20260708142321-create-asset-history.js
│
├── models/
│   ├── asset.js
│   ├── asset_categories.js
│   ├── asset_history.js
│   ├── employee.js
│   └── index.js
│
├── public/
│   ├── css/
│   │   └── styles.css
│   └── js/
│       ├── assets.js
│       ├── asset_history.js
│       ├── employees.js
│       └── main.js
│
├── routes/
│   ├── assets.js
│   ├── assets_history.js
│   └── employees.js
│
├── seeders/
│   └── 20260825174850-seed-asset-management.js
│
├── services/
│   ├── assets.service.js
│   ├── asset_history.service.js
│   └── employee.service.js
│
├── validators/
│   └── validate.js
│
├── views/
│   ├── assets/
│   │   ├── assets.pug
│   │   ├── asset_details.pug
│   │   ├── categories.pug
│   │   └── stock.pug
│   │
│   ├── assetsHistory/
│   │   └── assets.pug
│   │
│   ├── employees/
│   │   ├── details.pug
│   │   └── index.pug
│   │
│   ├── partials/
│   │   ├── footer.pug
│   │   ├── header.pug
│   │   └── sidebar.pug
│   │
│   └── layout.pug
│
├── screenshots/
│   ├── asset-management.png
│   ├── asset-list.png
│   ├── asset-add.png
│   ├── asset-stock.png
│   ├── asset-history.png
│   ├── issue-asset.png
│   ├── return-asset.png
│   ├── scrap-asset.png
│   ├── employee-management.png
│   └── employee-add.png
│
├── app.js
├── server.js
├── package.json
└── .env
```

---

## Database Design

The application uses four primary tables.

### Employees

Stores employee information.

```text
employees
├── id
├── name
├── email
├── employee_code
├── designation
├── status
├── created_at
└── updated_at
```

### Asset Categories

Stores available asset categories.

```text
asset_categories
├── id
├── category_name
├── status
├── created_at
└── updated_at
```

### Assets

Stores company asset information.

```text
assets
├── id
├── asset_name
├── serial_number
├── asset_category
├── model
├── branch
├── asset_price
├── status
├── createdAt
└── updatedAt
```

`asset_category` references `asset_categories.id`.

### Asset History

Stores the lifecycle events of assets.

```text
asset_history
├── id
├── asset_id
├── event_type
├── employee_id
├── remark
├── createdAt
└── updatedAt
```

Typical events:

```text
purchased
issued
returned
scrapped
```

### Relationship Overview

```text
Employee
   │
   │
   └──────────────┐
                  │
                  ▼
             Asset History
                  │
                  │
                  ▼
                Asset
                  │
                  │
                  ▼
           Asset Category
```

An asset belongs to an asset category, while asset history records the lifecycle of that asset and optionally associates an employee with the event.

---

## Asset Status

The application uses the following asset statuses:

```text
available
assigned
in repair
scrapped
```

### Available

The asset is in stock and ready to be issued.

### Assigned

The asset is currently issued to an employee.

### In Repair

The asset has been returned for repair.

### Scrapped

The asset is obsolete and should no longer appear in normal asset views.

---

## Asset History Events

The application records the following lifecycle events:

| Event       | Description                         |
| ----------- | ----------------------------------- |
| `purchased` | Asset was added to the organization |
| `issued`    | Asset was issued to an employee     |
| `returned`  | Asset was returned by an employee   |
| `scrapped`  | Asset was marked as obsolete        |

---

## Validation

Request validation is handled using `express-validator`.

Validation middleware is used before controller execution for operations such as:

* Employee creation
* Asset creation
* Category creation

This helps prevent invalid data from reaching the service/database layer.

---

## DataTables

DataTables is used for interactive tabular data.

It is used for displaying and working with:

* Employees
* Assets
* Asset history
* Stock information

The application uses AJAX-based data loading for relevant tables and supports search endpoints where required.

---

## Search

The application provides search functionality for employees and assets.

### Employee Search

Employees can be searched through:

```text
/employees/searchEmployees
```

### Asset Search

Assets can be searched through:

```text
/assets/searchAssets
```

Asset searches can be performed using information such as asset name, make/model, or serial number.

### Asset History Search

Asset history can be searched through:

```text
/asset-history/searchHistory
```

The history search supports searching assets using asset-related information such as asset name or serial number.

---

## Main Routes

### Assets

```text
GET  /assets
POST /assets/saveAsset
GET  /assets/stock
GET  /assets/getStockData
GET  /assets/categories
POST /assets/saveCategory
GET  /assets/getAssetDetails/:id
GET  /assets/searchAssets
```

### Employees

```text
GET  /employees
POST /employees/saveEmployee
GET  /employees/getEmployeeDetails/:id
GET  /employees/searchEmployees
```

### Asset History

```text
GET  /asset-history
GET  /asset-history/searchHistory
POST /asset-history/manageAsset
```

---

## Installation

### Prerequisites

Make sure the following are installed:

* Node.js
* PostgreSQL
* npm

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd asset-management
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root.

Configure the PostgreSQL/database connection values required by the application.

Example:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=asset_management
DB_USER=postgres
DB_PASSWORD=your_password
```

> Do not commit your `.env` file to GitHub.

### 4. Create the PostgreSQL database

Create a PostgreSQL database for the application:

```sql
CREATE DATABASE asset_management;
```

Make sure the database configuration in `.env` matches the database configuration used by the application.

### 5. Run migrations

Create the database tables using Sequelize CLI:

```bash
npx sequelize-cli db:migrate
```

Check migration status:

```bash
npx sequelize-cli db:migrate:status
```

### 6. Load seed data

The project includes seed data for testing the application.

Run:

```bash
npx sequelize-cli db:seed:all
```

The seed data contains:

* Asset categories
* Employees
* 50 assets
* Asset lifecycle history

To undo the latest seed:

```bash
npx sequelize-cli db:seed:undo
```

To undo all seeders:

```bash
npx sequelize-cli db:seed:undo:all
```

### 7. Start the application

Development mode:

```bash
npm run dev
```

Production/start mode:

```bash
npm start
```

The application will be available at:

```text
http://localhost:3000
```

---

## NPM Scripts

| Command       | Description                        |
| ------------- | ---------------------------------- |
| `npm start`   | Start the application              |
| `npm run dev` | Start the application with Nodemon |
| `npm test`    | Placeholder test command           |

---

## Logging

The application uses:

* **Morgan** for HTTP request logging
* **Winston** for application logging

Log files are stored under:

```text
logs/
├── combined.log
└── error.log
```

---

## Security and Middleware

The application includes:

* CORS
* JSON request parsing
* URL-encoded request parsing
* Morgan request logging
* Express Validator
* Helmet
* Static file serving

---

## Configuration

Database and application configuration are handled through:

```text
config/
├── config.js
├── config.json
├── database.js
└── logger.js
```

Environment-specific values can be supplied through `.env`.

---

## Development

The application uses Nodemon for development:

```bash
npm run dev
```

Nodemon automatically restarts the server when source files change.

---

## Future Improvements

Potential future enhancements include:

* Authentication and role-based access control
* Dashboard with asset statistics
* Advanced asset reports
* Export asset data to Excel/PDF
* Pagination for large datasets
* Audit logging for administrative actions
* Email notifications for asset issue/return operations
* Asset depreciation tracking
* Automated reminders for assets in repair
* More advanced reporting and analytics

---

## Assignment Requirements

This project implements the requested Asset Management requirements:

* Employee Master
* Asset Master
* Asset Category Master
* Stock View
* Issue Asset
* Return Asset
* Scrap Asset
* Asset History

The original task specifies Node.js/Express, PostgreSQL, Sequelize ORM, Jade for HTML, Bootstrap, CSS, and DataTables.net as the technology stack. This implementation uses **Pug** as the HTML template engine.

---

## License

This project is currently licensed under:

```text
ISC
```

as specified in `package.json`.

---

## Author

**Amal Jith**

Built as a full-stack Asset Management System using Node.js, Express, PostgreSQL, Sequelize, Pug, Bootstrap, and DataTables.
