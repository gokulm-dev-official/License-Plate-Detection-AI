import { Link, useLocation } from 'react-router-dom';
import { Car, LayoutDashboard, User } from 'lucide-react';

const Navbar = () => {
    const location = useLocation();

    return (
        <nav className="sticky top-0 z-50 glass bg-white/80 backdrop-blur-md border-b border-gray-100">
            <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-3 group">
                    <div className="bg-primary p-2.5 rounded-xl text-white transition-transform group-hover:scale-110">
                        <Car size={24} />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-gray-900">
                        License Plate <span className="text-primary font-black">Detector</span>
                    </span>
                </Link>
                <div className="flex items-center gap-8">
                    <Link
                        to="/"
                        className={`font-semibold transition-colors ${location.pathname === '/' ? 'text-primary' : 'text-gray-500 hover:text-primary'
                            }`}
                    >
                        Detection
                    </Link>
                    <Link
                        to="/dashboard"
                        className={`flex items-center gap-2 font-semibold transition-colors ${location.pathname === '/dashboard' ? 'text-primary' : 'text-gray-500 hover:text-primary'
                            }`}
                    >
                        <LayoutDashboard size={20} />
                        <span>Dashboard</span>
                    </Link>
                    <Link
                        to="/about"
                        className={`flex items-center gap-2 font-semibold transition-colors ${location.pathname === '/about' ? 'text-primary' : 'text-gray-500 hover:text-primary'
                            }`}
                    >
                        <User size={20} />
                        <span>About</span>
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
