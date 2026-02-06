import express from 'express';
import cors from 'cors';
import multer from 'multer';
import path from 'path';
import fs from 'fs'; //fájlkezeléshez (létrahozás, törlés)

const app = express();
const PORT = 3000;

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage });

//Middleware
app.use(cors());
app.use(express.static('uploads'));

//Routes
app.post('/upload', upload.single('file'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: 'No file uploaded' });
    }
    res.json({ message: 'File upladed successfully', filename: req.file.filename });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});