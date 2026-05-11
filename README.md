# Ticket Management Dashboard

A full-stack Ticket Management System built with **Spring Boot**, **Java**, and **JPA**. This application features a professional dashboard for managing support tickets, tracking issues, and generating summary reports.

## 🚀 Features
- **Ticket Management**: Create, View, Update, and Soft-Delete tickets.
- **Reporting**: Summary reports by status, priority, and assignee utilization.
- **In-Memory Database**: Uses **H2 Database** for easy setup and testing (out-of-the-box).
- **Modern UI**: A clean, responsive dashboard for managing current tickets.

## 🛠️ Tech Stack
- **Backend**: Spring Boot 3.5.x, Spring Data JPA, Lombok
- **Database**: H2 (In-memory), MySQL (Optional)
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Build Tool**: Maven

## 🚦 Getting Started
1. Clone the repository.
2. Ensure you have Java 17+ installed.
3. Run the application using:
   ```bash
   ./mvnw spring-boot:run
   ```
4. Access the dashboard at `http://localhost:8080`.

## 📂 Project Structure
- `src/main/java`: Backend controllers, services, and models.
- `src/main/resources/static`: Frontend dashboard UI.
- `src/main/resources/application.properties`: Configuration (H2 enabled by default).
