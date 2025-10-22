// ...existing code...
import express from 'express';
import cors from 'cors';
const app = express();

const PORT = 8080;

// middleware
app.use(cors({
    origin: '*'
}));
app.use(express.json());

app.get("/hello", (req, res) => {
    res.json({
        message: "this message from hello route"
    });
});

app.listen(PORT, () => {
    console.log(`Server is running at port ${PORT}`);
});
// ...existing code...