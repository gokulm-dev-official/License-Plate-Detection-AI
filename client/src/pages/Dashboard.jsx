import { useState, useEffect } from 'react';
import VehicleList from '../components/VehicleList';
import { vehicleService } from '../services/api';
import { Search, Loader2, Filter, Download, X } from 'lucide-react';
import toast from 'react-hot-toast';

const Dashboard = () => {
    const [vehicles, setVehicles] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchVehicles();
    }, []);

    const fetchVehicles = async () => {
        setIsLoading(true);
        try {
            const { data } = await vehicleService.getAll();
            setVehicles(data);
        } catch (error) {
            toast.error('Failed to load records');
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this record?')) {
            try {
                await vehicleService.delete(id);
                toast.success('Record deleted');
                fetchVehicles();
            } catch (error) {
                toast.error('Failed to delete');
            }
        }
    };

    const [editingVehicle, setEditingVehicle] = useState(null);
    const [editForm, setEditForm] = useState({ vehicleName: '', plateNumber: '' });

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            await vehicleService.update(editingVehicle._id, editForm);
            toast.success('Record updated');
            setEditingVehicle(null);
            fetchVehicles();
        } catch (error) {
            toast.error('Failed to update');
        }
    };

    const startEdit = (vehicle) => {
        setEditingVehicle(vehicle);
        setEditForm({ vehicleName: vehicle.vehicleName, plateNumber: vehicle.plateNumber });
    };

    const filteredVehicles = vehicles.filter((v) =>
        v.plateNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        v.vehicleName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="max-w-7xl mx-auto py-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                <div>
                    <h1 className="text-4xl font-black text-gray-900 mb-2 tracking-tight">Vehicle Database</h1>
                    <p className="text-gray-500 font-medium">Manage and search through detected vehicle records.</p>
                </div>

                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-5 py-3 bg-white border border-gray-200 rounded-xl font-bold text-gray-700 hover:bg-gray-50 transition-colors">
                        <Download size={20} />
                        Export CSV
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-10">
                <div className="lg:col-span-3 relative">
                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Search by plate number or vehicle name..."
                        className="w-full pl-14 pr-6 py-4 bg-white border border-gray-100 rounded-2xl shadow-sm focus:ring-4 focus:ring-primary/10 outline-none transition-all text-lg"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="relative group">
                    <Filter className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={20} />
                    <select className="w-full pl-14 pr-6 py-4 bg-white border border-gray-100 rounded-2xl shadow-sm focus:ring-4 focus:ring-primary/10 outline-none transition-all text-lg appearance-none font-medium cursor-pointer">
                        <option>All Entries</option>
                        <option>Last 24 Hours</option>
                        <option>This Week</option>
                    </select>
                </div>
            </div>

            {isLoading ? (
                <div className="flex flex-col items-center justify-center py-40">
                    <Loader2 className="animate-spin text-primary mb-4" size={48} />
                    <p className="text-gray-400 font-bold animate-pulse uppercase tracking-[0.2em] text-sm">Synchronizing Database</p>
                </div>
            ) : (
                <VehicleList vehicles={filteredVehicles} onDelete={handleDelete} onEdit={startEdit} />
            )}

            {editingVehicle && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
                    <div className="card w-full max-w-md shadow-2xl scale-in-center overflow-hidden">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-2xl font-bold text-gray-900">Edit Record</h2>
                            <button
                                onClick={() => setEditingVehicle(null)}
                                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                            >
                                <X size={20} className="text-gray-400" />
                            </button>
                        </div>

                        <form onSubmit={handleUpdate} className="space-y-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-2 uppercase tracking-wider">
                                    Vehicle Name / Model
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={editForm.vehicleName}
                                    onChange={(e) => setEditForm({ ...editForm, vehicleName: e.target.value })}
                                    className="w-full bg-gray-50 border-2 border-transparent focus:border-primary focus:bg-white outline-none ring-primary/10 hover:border-gray-100 focus:ring-4 rounded-2xl px-5 py-4 text-lg transition-all duration-300"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-2 uppercase tracking-wider">
                                    License Plate
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={editForm.plateNumber}
                                    onChange={(e) => setEditForm({ ...editForm, plateNumber: e.target.value.toUpperCase() })}
                                    className="w-full bg-gray-50 border-2 border-transparent focus:border-primary focus:bg-white outline-none ring-primary/10 hover:border-gray-100 focus:ring-4 rounded-2xl px-5 py-4 text-xl font-bold tracking-widest transition-all duration-300"
                                />
                            </div>

                            <div className="flex gap-4 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setEditingVehicle(null)}
                                    className="flex-1 py-4 bg-gray-100 text-gray-600 font-bold rounded-2xl hover:bg-gray-200 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 py-4 bg-primary text-white font-bold rounded-2xl shadow-lg shadow-blue-500/30 hover:bg-primary-dark transition-all"
                                >
                                    Save Changes
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
