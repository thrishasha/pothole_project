import { useApp } from '../context/AppContext';
import { useState, useEffect } from 'react';
import axios from "axios";
import {
    User, Bell, Shield, MapPin, Database, Cloud,
    Globe, Mail, Phone, Lock, Eye, EyeOff,
    Save, RefreshCw, AlertTriangle, CheckCircle,
    Download
} from 'lucide-react';

const Settings = () => {
    const { useRealApi, toggleApiMode, refreshData } = useApp();

    const [activeTab, setActiveTab] = useState('general');
    const [showPassword, setShowPassword] = useState(false);
    const [saved, setSaved] = useState(false);

    // ================= STATES =================

    const [profile, setProfile] = useState({
        name: 'Admin User',
        email: 'admin@tnroads.gov.in',
        phone: '+91 98765 43210',
        department: 'Road Safety Department',
        location: 'Nagercoil, Tamil Nadu'
    });

    const [notifications, setNotifications] = useState({
        emailAlerts: true,
        pushNotifications: true,
        smsAlerts: false
    });

    const [preferences, setPreferences] = useState({
        language: 'English',
        timezone: 'IST (UTC+5:30)',
        autoRefresh: true,
        refreshInterval: 15
    });

    const [apiSettings, setApiSettings] = useState({
        apiUrl: 'http://127.0.0.1:5000',
        autoSync: true,
        syncInterval: 30
    });

    // ================= LOAD SETTINGS =================

    useEffect(() => {
        axios.get("http://127.0.0.1:5000/settings")
            .then(res => {
                setApiSettings(res.data);
            })
            .catch(err => console.log("Error loading settings:", err));
    }, []);

    // ================= SAVE SETTINGS =================

    const handleSave = async () => {
        try {
            await axios.post("http://127.0.0.1:5000/settings", apiSettings);

            setSaved(true);
            setTimeout(() => setSaved(false), 3000);
        } catch (err) {
            console.error("Save failed:", err);
        }
    };

    // ================= TEST CONNECTION =================

    const testConnection = async () => {
        try {
            const res = await axios.get("http://127.0.0.1:5000/");
            alert("✅ Connected: " + res.data);
        } catch (err) {
            alert("❌ Connection Failed");
        }
    };

    // ================= UI =================

    const tabs = [
        { id: 'general', label: 'General', icon: User },
        { id: 'notifications', label: 'Notifications', icon: Bell },
        { id: 'preferences', label: 'Preferences', icon: Globe },
        { id: 'api', label: 'API & Data', icon: Database },
        { id: 'security', label: 'Security', icon: Shield },
        { id: 'about', label: 'About', icon: MapPin },
    ];

    return (
        <div className="space-y-6 animate-slide-up">

            {/* HEADER */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold">Settings</h1>
                    <p className="text-gray-500">Manage system configuration</p>
                </div>

                <button
                    onClick={handleSave}
                    className="bg-[#002245] text-white px-6 py-2 rounded-lg flex items-center gap-2"
                >
                    <Save className="w-4 h-4" />
                    Save Changes
                </button>
            </div>

            {saved && (
                <div className="bg-green-100 p-3 rounded-lg flex items-center gap-2">
                    <CheckCircle className="text-green-600" />
                    Settings saved successfully!
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

                {/* SIDEBAR */}
                <div className="bg-white p-4 rounded-xl shadow">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`block w-full text-left px-4 py-2 rounded-lg mb-2 ${
                                activeTab === tab.id ? 'bg-[#002245] text-white' : 'hover:bg-gray-100'
                            }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* CONTENT */}
                <div className="lg:col-span-3 space-y-6">

                    {/* GENERAL */}
                    {activeTab === 'general' && (
                        <div className="card p-6">
                            <h2 className="text-xl font-semibold mb-4">Profile</h2>

                            <input
                                value={profile.name}
                                onChange={e => setProfile({...profile, name: e.target.value})}
                                className="input-field mb-3"
                                placeholder="Name"
                            />

                            <input
                                value={profile.email}
                                onChange={e => setProfile({...profile, email: e.target.value})}
                                className="input-field mb-3"
                                placeholder="Email"
                            />
                        </div>
                    )}

                    {/* API SETTINGS */}
                    {activeTab === 'api' && (
                        <div className="card p-6">

                            <h2 className="text-xl font-semibold mb-4">API Configuration</h2>

                            {/* MODE SWITCH */}
                            <div className="flex justify-between items-center mb-4">
                                <p>Mode: {useRealApi ? "Live API" : "Demo"}</p>

                                <button
                                    onClick={toggleApiMode}
                                    className="bg-blue-600 text-white px-4 py-2 rounded"
                                >
                                    Toggle Mode
                                </button>
                            </div>

                            {/* API URL */}
                            <input
                                type="text"
                                value={apiSettings.apiUrl}
                                onChange={(e) =>
                                    setApiSettings({ ...apiSettings, apiUrl: e.target.value })
                                }
                                className="input-field mb-4"
                                placeholder="API URL"
                            />

                            {/* BUTTONS */}
                            <div className="flex gap-3">
                                <button
                                    onClick={testConnection}
                                    className="bg-green-600 text-white px-4 py-2 rounded flex items-center gap-2"
                                >
                                    <RefreshCw className="w-4 h-4" />
                                    Test Connection
                                </button>

                                <button
                                    onClick={refreshData}
                                    className="border px-4 py-2 rounded"
                                >
                                    Refresh Data
                                </button>
                            </div>

                            {/* WARNING */}
                            <div className="bg-yellow-100 p-3 rounded mt-4 flex items-center gap-2">
                                <AlertTriangle className="text-yellow-600" />
                                Make sure backend is running
                            </div>
                        </div>
                    )}

                    {/* ABOUT */}
                    {activeTab === 'about' && (
                        <div className="card p-6 text-center">
                            <h2 className="text-xl font-bold">PaveAI 🚧</h2>
                            <p className="text-gray-500 mt-2">
                                AI-based pothole detection system
                            </p>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
};

export default Settings;