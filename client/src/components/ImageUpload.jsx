import { useState, useRef } from 'react';
import { Upload, X, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { vehicleService } from '../services/api';

const ImageUpload = ({ onDetectionComplete }) => {
    const [preview, setPreview] = useState(null);
    const [isProcessing, setIsProcessing] = useState(false);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (!file.type.startsWith('image/')) {
                toast.error('Please upload an image file');
                return;
            }
            setPreview(URL.createObjectURL(file));
            performBackendOCR(file);
        }
    };

    const performBackendOCR = async (file) => {
        setIsProcessing(true);
        try {
            const formData = new FormData();
            formData.append('image', file);

            // Upload to backend which now runs Python OCR
            const response = await vehicleService.uploadImage(formData);

            const { plateNumber, imageUrl } = response.data;

            if (!plateNumber) {
                toast.error('Could not detect plate clearly. Please try a different angle.');
            } else {
                toast.success('AI Detection Successful!');
            }

            onDetectionComplete(plateNumber, file, imageUrl);
        } catch (error) {
            console.error('OCR Error:', error);
            toast.error('Engine connection failed');
        } finally {
            setIsProcessing(false);
        }
    };

    const clearImage = () => {
        setPreview(null);
        onDetectionComplete('', null, '');
    };

    return (
        <div className="w-full">
            {!preview ? (
                <label
                    className="flex flex-col items-center justify-center w-full h-80 border-2 border-dashed border-gray-200 rounded-3xl cursor-pointer bg-white hover:bg-gray-50 transition-all duration-300 group"
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                        e.preventDefault();
                        const file = e.dataTransfer.files[0];
                        if (file) handleFileChange({ target: { files: [file] } });
                    }}
                >
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <div className="bg-blue-50 p-6 rounded-full text-primary group-hover:scale-110 transition-transform duration-300 mb-4">
                            <Upload size={40} />
                        </div>
                        <p className="mb-2 text-xl font-bold text-gray-700">Drop vehicle image here</p>
                        <p className="text-sm text-gray-400">PNG, JPG, WEBP (max. 10MB)</p>
                    </div>
                    <input
                        type="file"
                        className="hidden"
                        accept="image/*"
                        onChange={handleFileChange}
                    />
                    <button className="btn-primary mt-4 pointer-events-none">
                        Browse Files
                    </button>
                </label>
            ) : (
                <div className="relative group overflow-hidden rounded-3xl shadow-xl bg-white aspect-video flex items-center justify-center border border-gray-100">
                    <img
                        src={preview}
                        alt="Preview"
                        className="w-full h-full object-contain"
                    />
                    <button
                        onClick={clearImage}
                        className="absolute top-4 right-4 p-2 bg-black/50 backdrop-blur-md text-white rounded-full hover:bg-black/70 transition-colors"
                    >
                        <X size={20} />
                    </button>

                    {isProcessing && (
                        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center text-white p-6">
                            <div className="relative mb-4">
                                <Loader2 size={48} className="animate-spin text-primary" />
                            </div>
                            <p className="text-lg font-semibold mb-2">Powering up Python AI...</p>
                            <p className="text-sm text-gray-300 text-center max-w-[200px]">This uses advanced neural networks for ultra-precise detection</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default ImageUpload;
