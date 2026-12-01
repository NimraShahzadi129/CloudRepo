
const express = require('express');
const { CosmosClient } = require('@azure/cosmos');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Cosmos DB Configuration
const connectionString = process.env.CosmosConnectionString;

const client = new CosmosClient(connectionString);
const database = client.database('UserDB');
const container = database.container('Users');

// Signup API
app.post('/api/signup', async (req, res) => {
    try {
        const { name, email } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                message: 'Name and email are required.'
            });
        }

        const user = {
            id: uuidv4(),
            name: name.trim(),
            email: email.trim().toLowerCase()
        };

        await container.items.create(user);

        res.status(201).json({
            message: 'User registered successfully!',
            user: user
        });

    } catch (error) {
        console.error('Signup Error:', error);

        res.status(500).json({
            message: 'Something went wrong.',
            error: error.message
        });
    }
});

// Home Route
app.get('/', (req, res) => {
    res.send('Signup Application is Running!');
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
