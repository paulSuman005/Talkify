// import path from 'path';
// import multer from 'multer';


// const upload = multer({
//     dest: "uploads/",
//     limits: {fileSize: 50*1024*1024},
//     storage: multer.diskStorage({
//         destination: "uploads/",
//         filename: (_req, file, cb) => {
//             cb(null, file.originalname);
//         }
//     }),
//     fileFilter: (req, file, cb) => {
//         let ext = path.extname(file.originalname);

//         if(
//             ext !== ".jpg" &&
//             ext !== ".jpeg" &&
//             ext !== ".webp" &&
//             ext !== ".png" &&
//             ext !== ".mp4" &&
//             ext !== ".pdf" &&
//             ext !== ".doc" &&
//             ext !== ".docx" &&
//             ext !== ".zip" &&
//             ext !== ".rar"
//         ){
//             cb(new Error(`Unsupported file type! ${ext}`), false);
//             return;
//         }

//         cb(null, true);
//     }
// })

// export default upload;


import path from "path";
import multer from "multer";
import crypto from "crypto";
import { allowedMimeTypes } from "../utils/constVariables.js";

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname);
    const uniqueName = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}${ext}`;
    cb(null, uniqueName);
  }
});

const upload = multer({
  storage,
  limits: {
    fileSize: 50 * 1024 * 1024 // 50MB
  },
  fileFilter: (_req, file, cb) => {
    if (!allowedMimeTypes.includes(file.mimetype)) {
      cb(
        new Error(`Unsupported file type: ${file.mimetype}`),
        false
      );
      return;
    }
    cb(null, true);
  }
});

export default upload;
