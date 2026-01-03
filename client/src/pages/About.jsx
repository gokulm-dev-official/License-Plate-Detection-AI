import { Github, Linkedin, Mail, Phone, User, Zap, Briefcase, GraduationCap, ChevronRight } from 'lucide-react';

const About = () => {
    const user = {
        name: import.meta.env.VITE_USER_NAME || 'GOKUL M',
        role: import.meta.env.VITE_USER_ROLE || 'Full Stack Engineer & AI Researcher',
        tag: import.meta.env.VITE_USER_TAG || 'LEAD ARCHITECT',
        bio: import.meta.env.VITE_USER_BIO || 'I create clean, modern websites using high-performance technologies and enjoy building impactful AI healthcare solutions.',
        github: import.meta.env.VITE_USER_GITHUB_URL || '#',
        linkedin: import.meta.env.VITE_USER_LINKEDIN_URL || '#',
        gmail: import.meta.env.VITE_USER_GMAIL || 'gokulxmg26@gmail.com',
        phone: import.meta.env.VITE_USER_PHONE || '+91 6382024508',
        projectFocus: import.meta.env.VITE_USER_PROJECT_FOCUS || 'Advanced LungAI Diagnostic System',
        skills: (import.meta.env.VITE_USER_SKILLS || 'React,Express.js,MongoDB,Node.js,Python,TensorFlow,Tailwind CSS,Vite').split(','),
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] py-12 px-4 sm:px-6 lg:px-8 font-sans">
            <div className="max-w-5xl mx-auto space-y-8">

                {/* Header Card */}
                <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 p-12 text-center space-y-8 animate-in fade-in slide-in-from-top-4 duration-700">
                    <div className="flex justify-center">
                        <span className="bg-blue-50 text-blue-500 text-[10px] font-black tracking-[0.2em] px-4 py-1.5 rounded-full border border-blue-100 uppercase">
                            {user.tag}
                        </span>
                    </div>

                    <div className="space-y-2">
                        <h1 className="text-7xl font-black text-gray-900 tracking-tighter">
                            {user.name}
                        </h1>
                        <p className="text-2xl font-medium text-gray-400 tracking-tight">
                            {user.role}
                        </p>
                    </div>

                    <p className="max-w-2xl mx-auto text-lg text-gray-500 italic font-medium leading-relaxed">
                        "{user.bio}"
                    </p>

                    <div className="flex flex-wrap justify-center gap-4 pt-4">
                        <a href={user.github} target="_blank" rel="noopener noreferrer"
                            className="flex items-center gap-3 px-8 py-4 bg-[#0F172A] text-white rounded-2xl font-bold hover:scale-105 transition-all shadow-lg shadow-black/10">
                            <Github size={20} />
                            GitHub
                        </a>
                        <a href={user.linkedin} target="_blank" rel="noopener noreferrer"
                            className="flex items-center gap-3 px-8 py-4 bg-[#0077B5] text-white rounded-2xl font-bold hover:scale-105 transition-all shadow-lg shadow-blue-500/20">
                            <Linkedin size={20} />
                            LinkedIn
                        </a>
                        <a href={`mailto:${user.gmail}`}
                            className="flex items-center gap-3 px-8 py-4 bg-[#EF4444] text-white rounded-2xl font-bold hover:scale-105 transition-all shadow-lg shadow-red-500/20">
                            <Mail size={20} />
                            Gmail
                        </a>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">

                    {/* Communication Registry */}
                    <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 p-10 space-y-8">
                        <div className="flex items-center gap-3 text-blue-500">
                            <User size={24} strokeWidth={2.5} />
                            <h2 className="text-xl font-black text-gray-900 tracking-tight">Communication Registry</h2>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center gap-5 p-6 bg-gray-50/50 rounded-3xl border border-gray-100 transition-colors hover:bg-gray-50">
                                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-gray-400 shadow-sm">
                                    <Mail size={20} />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-0.5">Primary Gmail</p>
                                    <p className="font-bold text-gray-900">{user.gmail}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-5 p-6 bg-gray-50/50 rounded-3xl border border-gray-100 transition-colors hover:bg-gray-50">
                                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-gray-400 shadow-sm">
                                    <Phone size={20} />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-0.5">Mobile Terminal</p>
                                    <p className="font-bold text-gray-900">{user.phone}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-5 p-6 bg-gray-50/50 rounded-3xl border border-gray-100 transition-colors hover:bg-gray-50">
                                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-gray-400 shadow-sm">
                                    <Briefcase size={20} />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-0.5">Project Focus</p>
                                    <p className="font-bold text-gray-900 italic text-sm">{user.projectFocus}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* System Bio & Skills */}
                    <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 p-10 space-y-8">
                        <div className="flex items-center gap-3 text-blue-500">
                            <Zap size={24} strokeWidth={2.5} />
                            <h2 className="text-xl font-black text-gray-900 tracking-tight">System Bio & Skills</h2>
                        </div>

                        <p className="text-gray-400 italic font-medium leading-relaxed">
                            "Passionate developer specialized in building AI-integrated medical healthcare systems and high-performance web applications."
                        </p>

                        <div className="space-y-4">
                            <h3 className="text-[10px] font-black text-blue-500 uppercase tracking-[0.2em]">Core Competencies</h3>
                            <div className="flex flex-wrap gap-2">
                                {user.skills.map((skill, index) => (
                                    <span key={index} className="px-5 py-2.5 bg-[#0F172A] text-white text-xs font-bold rounded-xl shadow-sm hover:scale-105 transition-transform">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <footer className="text-center pt-8 pb-4">
                    <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.4em]">
                        Proprietary Design by {user.name} © 2025
                    </p>
                </footer>
            </div>
        </div>
    );
};

export default About;
