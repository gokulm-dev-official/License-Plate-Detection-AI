import { useState } from 'react';
import ImageUpload from '../components/ImageUpload';
import DetectionResult from '../components/DetectionResult';
import { Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
    const [detectedPlate, setDetectedPlate] = useState('');
    const [imageFile, setImageFile] = useState(null);
    const [backendImageUrl, setBackendImageUrl] = useState('');

    const handleDetectionComplete = (plate, file, imageUrl) => {
        setDetectedPlate(plate);
        setImageFile(file);
        setBackendImageUrl(imageUrl);
    };

    const handleSaveSuccess = () => {
        setDetectedPlate('');
        setImageFile(null);
        setBackendImageUrl('');
    };

    return (
        <div className="max-w-4xl mx-auto py-10 lg:py-20">
            <div className="text-center mb-16 space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-primary rounded-full font-bold text-xs uppercase tracking-widest animate-bounce">
                    <Sparkles size={14} />
                    <span>Next Generation AI OCR</span>
                </div>
                <h1 className="text-5xl lg:text-7xl font-black text-gray-900 tracking-tight leading-[1.1]">
                    License Plate <span className="text-primary italic">Detection</span>
                </h1>
                <p className="text-xl text-gray-500 max-w-xl mx-auto font-medium">
                    Upload any vehicle image and let our AI extract the license plate number with precision.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-12">
                <section className="space-y-6">
                    <div className="flex items-center justify-between px-2">
                        <h2 className="text-2xl font-bold text-gray-800">1. Upload Image</h2>
                    </div>
                    <ImageUpload onDetectionComplete={handleDetectionComplete} />
                </section>

                {detectedPlate && (
                    <section className="space-y-6">
                        <div className="flex items-center justify-between px-2">
                            <h2 className="text-2xl font-bold text-gray-800">2. Verify & Save</h2>
                        </div>
                        <DetectionResult
                            detectedPlate={detectedPlate}
                            imageFile={imageFile}
                            backendImageUrl={backendImageUrl}
                            onSaveSuccess={handleSaveSuccess}
                        />
                    </section>
                )}
            </div>

            <div className="mt-20 text-center">
                <Link
                    to="/dashboard"
                    className="inline-flex items-center gap-2 text-gray-400 hover:text-primary transition-colors font-bold group"
                >
                    View recent records
                    <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                </Link>
            </div>
        </div>
    );
};

export default Home;
