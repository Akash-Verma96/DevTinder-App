const express = require('express')

const {connectDB} = require('./config/database')
const cookie_parser = require('cookie-parser')
const authRouter = require('./routes/authRouter')
const profileRouter = require('./routes/profileRouter')
const requestRouter = require('./routes/requestRouter')
const userRouter = require('./routes/user')
const cors = require('cors')
const http = require('http')
const initializeSocket = require('./utils/socket')

require('dotenv').config()

const app = express();
const port = process.env.PORT;

app.use(cors({
    origin : "http://localhost:5173",
    credentials : true
}))
app.use(express.json()); // to read _id of mongodb json file
app.use(cookie_parser()); // to read cookie token from auth while authantication of user




app.use('/', authRouter);
app.use('/', profileRouter);
app.use('/', requestRouter);
app.use('/', userRouter)


const server = http.createServer(app);

initializeSocket(server);


// connecting database
connectDB()
    .then(() => {
        console.log("Database Connected Successfully...");
        server.listen(port, () => {
            console.log(`Server is up on port ${port}`);
        });
    })
    .catch(err => {
        console.log("Database connection failed...", err);
    });
