import { Trash2, Calendar, MapPin, Hash, Edit2 } from 'lucide-react';

const VehicleList = ({ vehicles, onDelete, onEdit }) => {
    if (vehicles.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-100 italic text-gray-400">
                <p className="text-xl">No records found</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vehicles.map((vehicle) => (
                <div key={vehicle._id} className="group card hover:shadow-xl transition-all duration-500 overflow-hidden flex flex-col">
                    {vehicle.imageUrl ? (
                        <div className="aspect-video relative overflow-hidden bg-gray-100 -mx-6 -mt-6 mb-4">
                            <img
                                src={`http://localhost:5000${vehicle.imageUrl}`}
                                alt={vehicle.vehicleName}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute top-4 left-4">
                                <span className="bg-black/50 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full border border-white/20">
                                    Detected
                                </span>
                            </div>
                        </div>
                    ) : (
                        <div className="aspect-video relative overflow-hidden bg-gray-50 -mx-6 -mt-6 mb-4 flex items-center justify-center">
                            <Hash size={40} className="text-gray-200" />
                        </div>
                    )}

                    <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-primary transition-colors">
                            {vehicle.vehicleName}
                        </h3>
                        <div className="bg-gray-50 border-2 border-gray-100 rounded-xl px-4 py-3 mb-4 inline-block">
                            <span className="text-xl font-black tracking-widest text-gray-800 font-mono">
                                {vehicle.plateNumber}
                            </span>
                        </div>

                        <div className="space-y-2 text-sm text-gray-500 font-medium">
                            <div className="flex items-center gap-2">
                                <Calendar size={16} />
                                <span>{new Date(vehicle.detectedAt).toLocaleString()}</span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-gray-100 flex justify-end gap-2">
                        <button
                            onClick={() => onEdit(vehicle)}
                            className="p-3 text-primary bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors"
                            title="Edit Record"
                        >
                            <Edit2 size={20} />
                        </button>
                        <button
                            onClick={() => onDelete(vehicle._id)}
                            className="p-3 text-error bg-red-50 hover:bg-red-100 rounded-xl transition-colors"
                            title="Delete Record"
                        >
                            <Trash2 size={20} />
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default VehicleList;
