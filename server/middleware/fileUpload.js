import multer from 'multer';

// Memory storage syntax: File-ah hard disk-la save pannama direct-ah RAM buffer-la vaika uthavum
const storage = multer.memoryStorage();

// User anupura file exact-ah PDF-thana nu check pannura validation rule
const fileFilter = (req, file, cb) => {
  if (file.mimetype === 'application/pdf') {
    cb(null, true); // PDF-ah iruntha 'True' (Accept file)
  } else {
    cb(new Error('Only PDF files are allowed!'), false); // Illana custom error validation output
  }
};

// Multer integration settings configuration
const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 } // Max File Size limit: 5MB matrum allocation
});

export default upload;