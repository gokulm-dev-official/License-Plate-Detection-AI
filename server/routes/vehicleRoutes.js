const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const Vehicle = require('../models/Vehicle');

// Configure Multer for image uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

// Create a new vehicle record
router.post('/', async (req, res) => {
    try {
        const { vehicleName, plateNumber, imageUrl } = req.body;
        const newVehicle = new Vehicle({
            vehicleName,
            plateNumber,
            imageUrl
        });
        const savedVehicle = await newVehicle.save();
        res.status(201).json(savedVehicle);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Get all vehicles
router.get('/', async (req, res) => {
    try {
        const vehicles = await Vehicle.find().sort({ detectedAt: -1 });
        res.json(vehicles);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Update a vehicle record
router.put('/:id', async (req, res) => {
    try {
        const { vehicleName, plateNumber } = req.body;
        const vehicle = await Vehicle.findByIdAndUpdate(
            req.params.id,
            { vehicleName, plateNumber },
            { new: true, runValidators: true }
        );
        if (!vehicle) return res.status(404).json({ message: 'Vehicle not found' });
        res.json(vehicle);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Get a single vehicle
router.get('/:id', async (req, res) => {
    try {
        const vehicle = await Vehicle.findById(req.params.id);
        if (!vehicle) return res.status(404).json({ message: 'Vehicle not found' });
        res.json(vehicle);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Delete a vehicle
router.delete('/:id', async (req, res) => {
    try {
        console.log('Attempting to delete vehicle with ID:', req.params.id);
        const vehicle = await Vehicle.findByIdAndDelete(req.params.id);
        if (!vehicle) {
            console.log('Vehicle not found for ID:', req.params.id);
            return res.status(404).json({ message: 'Vehicle not found' });
        }
        console.log('Vehicle deleted successfully:', req.params.id);
        res.json({ message: 'Vehicle deleted successfully' });
    } catch (err) {
        console.error('Error deleting vehicle:', err.message);
        res.status(500).json({ message: err.message });
    }
});

const { execFile } = require('child_process');

// Upload image endpoint
router.post('/upload', upload.single('image'), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }

        const imageUrl = `/uploads/${req.file.filename}`;
        const filePath = path.join(__dirname, '..', 'uploads', req.file.filename);
        const scriptPath = path.join(__dirname, '..', 'ocr_engine.py');

        // Execute Python OCR script
        const pythonPath = process.env.PYTHON_PATH || 'python';
        execFile(pythonPath, [scriptPath, filePath], (error, stdout, stderr) => {
            if (error) {
                console.error('OCR Error:', stderr);
                return res.json({ imageUrl, plateNumber: '', error: 'OCR engine failure' });
            }

            const plateNumber = stdout.trim();
            res.json({ imageUrl, plateNumber });
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
