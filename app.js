const express = require("express");
const mysql = require("mysql2");
const app = express();

// Create MySQL connection
const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "12345678",
    database: "busbookingdb",
});

// Connect to MySQL
connection.connect((err) => {
    if (err) {
        console.error("Error connecting to MySQL:", err);
        return;
    }
    console.log("Connection has been established");

    // Define individual CREATE TABLE queries
    const createUsersTable = `
        CREATE TABLE IF NOT EXISTS Users (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            email VARCHAR(255) NOT NULL
        )`;

    const createBusesTable = `
        CREATE TABLE IF NOT EXISTS Buses (
            id INT AUTO_INCREMENT PRIMARY KEY,
            busNumber VARCHAR(50) NOT NULL,
            totalSeats INT NOT NULL,
            availableSeats INT NOT NULL
        )`;

    const createBookingsTable = `
        CREATE TABLE IF NOT EXISTS Bookings (
            id INT AUTO_INCREMENT PRIMARY KEY,
            seatNumber INT NOT NULL
        )`;

    const createPaymentsTable = `
        CREATE TABLE IF NOT EXISTS Payments (
            id INT AUTO_INCREMENT PRIMARY KEY,
            amountPaid DECIMAL(10,2) NOT NULL,
            paymentStatus VARCHAR(50) NOT NULL
        )`;

    // Array of queries
    const queries = [
        createUsersTable,
        createBusesTable,
        createBookingsTable,
        createPaymentsTable
    ];

    // Function to execute queries sequentially using connection.execute
    const executeQueries = async () => {
        for (const query of queries) {
            try {
                await new Promise((resolve, reject) => {
                    connection.execute(query, [], (err, results) => {
                        if (err) {
                            console.error("Error executing query:", err);
                            reject(err);
                            return;
                        }
                        console.log("Table created successfully");
                        resolve(results);
                    });
                });
            } catch (err) {
                console.error("Failed to create tables:", err);
                connection.end();
                return;
            }
        }
        console.log("All tables created successfully");
    };

    // Run the queries
    executeQueries();
});

// Basic route
app.get("/", (req, res) => {
    res.send("Bus Booking System");
});

// Start the server
app.listen(3000, () => {
    console.log("Server is running on port 3000");
});
