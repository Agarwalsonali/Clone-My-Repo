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

app.get('/about-us',(req,res)=>{
    res.json({
        message: "this message is from about-us route"
    });
})

app.get("/users", (req, res) => {
    res.json({
        message: "this message from users route",
        data: [
            { id: 1, name: "user1" },
            { id: 2, name: "user2" },
        ]
    });
});

app.listen(PORT, () => {
    console.log(`Server is running at port ${PORT}`);
});
// ...existing code...
