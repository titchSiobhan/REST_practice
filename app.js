import 'dotenv/config'
import { v4 as uuidv4 } from 'uuid';
import express from 'express';
import cors from 'cors';
import models from './models';
import routes from './routes'
const app = express();

const PORT = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
    req.context = {
        models,
        me: models.users[1]
    }
    next()
})

app.use('/session', routes.session);
app.use('/user', routes.user);
app.use('/messages', routes.message)


app.listen(PORT, (error) => {
    if (error) {
        throw error
    };
    console.log(`hello we're on port ${PORT}`)
})