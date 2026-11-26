<img width="1919" height="994" alt="Screenshot 2026-11-26 184049" src="https://github.com/user-attachments/assets/90eca8a1-dca0-4ce6-86b9-737604874e7f" />
<img width="1919" height="974" alt="Screenshot 2026-11-26 184109" src="https://github.com/user-attachments/assets/159d4fb0-d931-429c-abd8-fb20a8461252" />
<img width="1919" height="932" alt="Screenshot 2026-11-26 184117" src="https://github.com/user-attachments/assets/dad8e959-55c4-4b4e-9a8f-e4274073915a" />
<img width="1919" height="1005" alt="Screenshot 2026-11-26 184125" src="https://github.com/user-attachments/assets/5f7180fd-59c7-4f08-8f9a-001680239be9" />
<img width="1919" height="1020" alt="Screenshot 2026-11-26 184132" src="https://github.com/user-attachments/assets/e8a982ab-ad94-44da-8bdb-39efbac5e5e7" />
<img width="1918" height="1024" alt="Screenshot 2026-11-26 184138" src="https://github.com/user-attachments/assets/a8146133-9411-4536-8665-4f2ccd597934" />
<img width="1908" height="973" alt="Screenshot 2026-11-26 184100" src="https://github.com/user-attachments/assets/bfbe95e2-fe30-4c24-9651-fb707660aaa7" />
# Student Management System (SMS)

A RESTful API built using **Node.js, Express.js, and MongoDB** to manage student records.

## 🚀 Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- Nodemon

## 📁 Project Structure

```text
node-js-sms-exam/
│
├── config/
│   └── db.js
│
├── controller/
│   └── student_controller.js
│
├── middleware/
│   └── httpError.js
│
├── model/
│   └── student_model.js
│
├── routes/
│   └── student.routes.js
│
├── server.js
├── package.json
└── README.md
```

## ⚙️ Installation

**1. Clone the repository**

```bash
git clone https://github.com/gnandipsinh/node-js-sms-exam.git
```

**2. Open project folder**

```bash
cd node-js-sms-exam
```

**3. Install dependencies**

```bash
npm install
```

**4. Start MongoDB**

Make sure MongoDB is running locally.

Database name: `sms`

**5. Run the server**

Development mode:

```bash
npm run dev
```

Normal mode:

```bash
npm start
```

Server URL:

```text
http://localhost:5000
```

## 🔗 API Endpoints

Base URL: `http://localhost:5000/student`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/add` | Add new student |
| GET | `/allStudents` | Get all students |
| GET | `/:id` | Find student by ID |
| PATCH | `/:id` | Update student |
| DELETE | `/:id` | Delete student by ID |
| DELETE | `/deleteAll` | Delete all students |

## 📝 API Request Examples

### 1. Add Student

**POST** `/student/add`

Request Body:

```json
{
  "name": "gnandipsinh",
  "GRID": 12345
}
```

### 2. Get All Students

**GET** `/student/allStudents`

### 3. Find Student By ID

**GET** `/student/:id`

Example:

```text
http://localhost:5000/student/60b82f7490cf3c95a117b6e8
```

### 4. Update Student

**PATCH** `/student/:id`

Request Body:

```json
{
  "name": "Updated Name"
}
```

Allowed update fields in controller: `name`, `email`.

### 5. Delete Student By ID

**DELETE** `/student/:id`

### 6. Delete All Students

**DELETE** `/student/deleteAll`

⚠️ This operation deletes all student records.

## 📚 Student Model

The student schema contains:

| Field | Type | Required |
|---|---|---|
| name | String | Yes |
| GRID | Number | Yes |
| course | String | No |

Available courses:

- fullstack
- graphic
- video editing

GRID must be unique.

## 👨‍💻 Author

**Gohil Gnandipsinh**

GitHub: https://github.com/gnandipsinh

---

⭐ If you find this project useful, give it a star on GitHub.

