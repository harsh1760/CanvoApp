import express from "express";
import multer from "multer";
import cors from "cors";
import path from "path";
import docxtoPDF from "docx-pdf";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 3000;

app.use(cors());

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, "upload"));
    },
    filename: (req, file, cb) => {
        cb(null, file.originalname);
    }
});

const upload = multer({ storage });


//post request 

app.post('/convertfile', upload.single('file'), (req, res, next) => {

    try {

        if (!req.file) {
            return res.status(400).json(
                {
                    message: "No File Uploaded"
                }
            )
        }
        // Defining output file path 
        let outputPath = path.join(__dirname, 'files', `${req.file.originalname}.pdf`)
        docxtoPDF(req.file.path, outputPath, (err, result) => {
            if (err) {
                console.log(err);
                return res.status(500).json(
                    {
                        message: "Error converting docx to pdf",
                    });
            }

            res.download(outputPath, () => {
                console.log("file download");
            })
        });

    } catch (error) {
        console.log(error);

        res.status(500).json(
            {
                message: "Internal server error"
            }
        );
    }


    
})



app.get("/", (req, res) => {
    res.send("Hello Harshad Prakash Shelar, how are you!");
});

app.post("/upload", upload.single("myfile"), (req, res) => {
    res.send(`File uploaded: ${req.file.originalname}`);
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
