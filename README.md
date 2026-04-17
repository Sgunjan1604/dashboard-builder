# 🚀 Dynamic Dashboard Builder

A full-stack web application that allows users to create, edit, and manage a customizable dashboard by adding, moving, and resizing UI components such as text, images, and charts.

---

## 📌 Features

* 🧩 Add multiple elements:

  * Text (editable content, font size, color)
  * Image (URL-based)
  * Chart (basic bar chart)

* 🖱 Drag and reposition elements on canvas

* 📐 Resize elements dynamically

* 🎯 Select elements to edit properties

* ❌ Delete elements

* 💾 Save layout to backend (MySQL)

* 🔄 Load saved layout on refresh

---

## 🛠 Tech Stack

### Frontend

* React.js (Vite)
* CSS (custom styling)
* Chart.js (for charts)

### Backend

* Node.js
* Express.js

### Database

* MySQL

---

## 📂 Project Structure

```
dashboard-builder/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   └── App.css
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── routes/
│   └── server.js
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository

```
git clone <your-repo-link>
cd dashboard-builder
```

---

### 2️⃣ Setup Backend

```
cd backend
npm install
node server.js
```

---

### 3️⃣ Setup Frontend

```
cd frontend
npm install
npm run dev
```

---

### 4️⃣ Database Setup (MySQL)

Run the following SQL:

```sql
CREATE DATABASE dashboard_builder;

USE dashboard_builder;

CREATE TABLE layouts (
  id INT PRIMARY KEY,
  data JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO layouts (id, data) VALUES (1, '[]');
```

---

## 🔗 API Endpoints

| Method | Endpoint | Description        |
| ------ | -------- | ------------------ |
| GET    | `/get`   | Fetch saved layout |
| POST   | `/save`  | Save layout        |

---

## 📸 Notes

* Images are currently added using URL-based sources.
* Some placeholder image services (like picsum.photos) may return different images on refresh.
* In a production system, images should be stored using stable URLs or file uploads.

---

## 🚀 Future Improvements

* Upload images from local system
* Multiple dashboards support
* Undo/Redo functionality
* Snap-to-grid alignment
* Editable chart data

---

## 👨‍💻 Author

**Gunjan Srivastava**

---

## 📌 Conclusion

This project demonstrates a complete full-stack implementation of a dynamic dashboard builder with interactive UI, state management, and backend persistence.

---
# 🚀 Dynamic Dashboard Builder

A full-stack web application that allows users to create, edit, and manage a customizable dashboard by adding, moving, and resizing UI components such as text, images, and charts.

---

## 📌 Features

* 🧩 Add multiple elements:

  * Text (editable content, font size, color)
  * Image (URL-based)
  * Chart (basic bar chart)

* 🖱 Drag and reposition elements on canvas

* 📐 Resize elements dynamically

* 🎯 Select elements to edit properties

* ❌ Delete elements

* 💾 Save layout to backend (MySQL)

* 🔄 Load saved layout on refresh

---

## 🛠 Tech Stack

### Frontend

* React.js (Vite)
* CSS (custom styling)
* Chart.js (for charts)

### Backend

* Node.js
* Express.js

### Database

* MySQL

---

## 📂 Project Structure

```
dashboard-builder/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   └── App.css
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── routes/
│   └── server.js
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository

```
git clone <your-repo-link>
cd dashboard-builder
```

---

### 2️⃣ Setup Backend

```
cd backend
npm install
node server.js
```

---

### 3️⃣ Setup Frontend

```
cd frontend
npm install
npm run dev
```

---

### 4️⃣ Database Setup (MySQL)

Run the following SQL:

```sql
CREATE DATABASE dashboard_builder;

USE dashboard_builder;

CREATE TABLE layouts (
  id INT PRIMARY KEY,
  data JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO layouts (id, data) VALUES (1, '[]');
```

---

## 🔗 API Endpoints

| Method | Endpoint | Description        |
| ------ | -------- | ------------------ |
| GET    | `/get`   | Fetch saved layout |
| POST   | `/save`  | Save layout        |

---

## 📸 Notes

* Images are currently added using URL-based sources.
* Some placeholder image services (like picsum.photos) may return different images on refresh.
* In a production system, images should be stored using stable URLs or file uploads.

---

## 🚀 Future Improvements

* Upload images from local system
* Multiple dashboards support
* Undo/Redo functionality
* Snap-to-grid alignment
* Editable chart data

---

## 👨‍💻 Author

**Gunjan Srivastava**

---

## 📌 Conclusion

This project demonstrates a complete full-stack implementation of a dynamic dashboard builder with interactive UI, state management, and backend persistence.

---
# 🚀 Dynamic Dashboard Builder

A full-stack web application that allows users to create, edit, and manage a customizable dashboard by adding, moving, and resizing UI components such as text, images, and charts.

---

## 📌 Features

* 🧩 Add multiple elements:

  * Text (editable content, font size, color)
  * Image (URL-based)
  * Chart (basic bar chart)

* 🖱 Drag and reposition elements on canvas

* 📐 Resize elements dynamically

* 🎯 Select elements to edit properties

* ❌ Delete elements

* 💾 Save layout to backend (MySQL)

* 🔄 Load saved layout on refresh

---

## 🛠 Tech Stack

### Frontend

* React.js (Vite)
* CSS (custom styling)
* Chart.js (for charts)

### Backend

* Node.js
* Express.js

### Database

* MySQL

---

## 📂 Project Structure

```
dashboard-builder/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   └── App.css
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── routes/
│   └── server.js
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository

```
git clone <your-repo-link>
cd dashboard-builder
```

---

### 2️⃣ Setup Backend

```
cd backend
npm install
node server.js
```

---

### 3️⃣ Setup Frontend

```
cd frontend
npm install
npm run dev
```

---

### 4️⃣ Database Setup (MySQL)

Run the following SQL:

```sql
CREATE DATABASE dashboard_builder;

USE dashboard_builder;

CREATE TABLE layouts (
  id INT PRIMARY KEY,
  data JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO layouts (id, data) VALUES (1, '[]');
```

---

## 🔗 API Endpoints

| Method | Endpoint | Description        |
| ------ | -------- | ------------------ |
| GET    | `/get`   | Fetch saved layout |
| POST   | `/save`  | Save layout        |

---

## 📸 Notes

* Images are currently added using URL-based sources.
* Some placeholder image services (like picsum.photos) may return different images on refresh.
* In a production system, images should be stored using stable URLs or file uploads.

---

## 🚀 Future Improvements

* Upload images from local system
* Multiple dashboards support
* Undo/Redo functionality
* Snap-to-grid alignment
* Editable chart data

---

## 👨‍💻 Author

**Gunjan Srivastava**

---

## 📌 Conclusion

This project demonstrates a complete full-stack implementation of a dynamic dashboard builder with interactive UI, state management, and backend persistence.

---
