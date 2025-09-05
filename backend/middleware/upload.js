const multer = require('multer');
const path = require('path');

// স্টোরেজ ইঞ্জিন সেটআপ
const storage = multer.diskStorage({
  destination: './uploads/', // ছবি কোথায় সেভ হবে
  filename: function(req, file, cb) {
    // ফাইলের নাম ইউনিক করার জন্য
    cb(null, 'prescription-' + Date.now() + path.extname(file.originalname));
  }
});

// আপলোড ফাংশন
const upload = multer({
  storage: storage,
  limits: { fileSize: 10000000 }, // ফাইল সাইজ লিমিট (10MB)
  fileFilter: function(req, file, cb) {
    checkFileType(file, cb);
  }
}).single('prescriptionScan'); // ফ্রন্টএন্ডের ফর্মের input field-এর নাম

// ফাইল টাইপ চেক করার ফাংশন
function checkFileType(file, cb) {
  const filetypes = /jpeg|jpg|png|gif/;
  const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = filetypes.test(file.mimetype);

  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb('Error: Images Only!');
  }
}

module.exports = upload;