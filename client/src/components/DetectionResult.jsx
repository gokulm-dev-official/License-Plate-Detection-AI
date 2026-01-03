import { useState, useEffect } from 'react';
import { Save, Edit2, CheckCircle2 } from 'lucide-react';
import { vehicleService } from '../services/api';
import toast from 'react-hot-toast';

const DetectionResult = ({ detectedPlate, imageFile, backendImageUrl, onSaveSuccess }) => {
    const [plate, setPlate] = useState(detectedPlate);
    const [vehicleName, setVehicleName] = useState('');
    const [isEditing, setIsEditing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        setPlate(detectedPlate);
    }, [detectedPlate]);

    const handleSave = async (backendImageUrl) => {
        if (!plate || !vehicleName) {
            toast.error('Plate number and vehicle name are required');
            return;
        }

        setIsSaving(true);
        try {
            await vehicleService.create({
                vehicleName,
                plateNumber: plate,
                imageUrl: backendImageUrl || '',
            });

            toast.success('Vehicle record saved!');
            onSaveSuccess();
            setVehicleName('');
        } catch (error) {
            console.error('Save error:', error);
            toast.error(error.response?.data?.message || 'Failed to save record');
        } finally {
            setIsSaving(false);
        }
    };

    if (!detectedPlate && !isSaving) return null;

    return (
        <div className="card mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center gap-2 mb-6 text-success">
                <CheckCircle2 size={24} />
                <h3 className="text-xl font-bold text-gray-900">Analysis Result</h3>
            </div>

            <div className="space-y-6">
                <div>
                    <label className="block text-sm font-bold text-gray-500 mb-2 uppercase tracking-wider">
                        Detected License Plate
                    </label>
                    <div className="relative group">
                        <input
                            type="text"
                            value={plate}
                            readOnly={!isEditing}
                            onChange={(e) => setPlate(e.target.value.toUpperCase())}
                            className={`w-full bg-gray-50 border-2 rounded-2xl px-5 py-4 text-2xl font-black tracking-[0.2em] transition-all duration-300 ${isEditing ? 'border-primary outline-none ring-4 ring-primary/10' : 'border-transparent'
                                }`}
                        />
                        <button
                            onClick={() => setIsEditing(!isEditing)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 hover:bg-white rounded-lg transition-colors border-2 border-transparent hover:border-gray-100"
                        >
                            <Edit2 size={20} className={isEditing ? 'text-primary' : 'text-gray-400'} />
                        </button>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-bold text-gray-500 mb-2 uppercase tracking-wider">
                        Vehicle Name / Model
                    </label>
                    <input
                        type="text"
                        value={vehicleName}
                        onChange={(e) => setVehicleName(e.target.value)}
                        placeholder="e.g. Tesla Model S, Honda Civic"
                        className="w-full bg-gray-50 border-2 border-transparent focus:border-primary focus:bg-white outline-none ring-primary/10 hover:border-gray-100 focus:ring-4 rounded-2xl px-5 py-4 text-lg transition-all duration-300"
                    />
                </div>

                <button
                    onClick={() => handleSave(backendImageUrl)}
                    disabled={isSaving}
                    className="w-full btn-primary flex items-center justify-center gap-2 py-5 text-lg font-bold disabled:opacity-50"
                >
                    {isSaving ? (
                        <span className="flex items-center gap-2">
                            <span className="w-5 h-5 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                            Saving Record...
                        </span>
                    ) : (
                        <>
                            <Save size={24} />
                            Save Record
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};

export default DetectionResult;
