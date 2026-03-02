import express from "express";
import dotenv from 'dotenv';
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({message: "API running properly"});
});

const port = process.env.PORT || 5000;

app.listen(port, () => {
    console.log(`Server running on PORT : ${port}`);
})