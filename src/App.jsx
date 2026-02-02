import React, { useState, useEffect } from "react";
import {
  Moon,
  Sun,
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  Calendar,
  Users,
  ListTodo,
  FileText,
  MessageSquare,
  BarChart3,
  Search,
  Settings,
  Bell,
  LogOut,
  ChevronDown,
  MapPin,
  User,
  HelpCircle,
  Mail,
  Phone,
  Edit,
  ArrowRight,
  Droplet,
  Sparkles,
  Heart,
  TrendingUp,
  Activity,
  Clock,
  ExternalLink,
  CheckCircle2,
  IdCard,
  UserCircle2,
} from "lucide-react";

export default function PatientDashboard() {
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeItem, setActiveItem] = useState("Patients");
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [activeTab, setActiveTab] = useState("Chart");
  const [notifications] = useState(3);

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Appointments", icon: Calendar },
    { name: "Patients", icon: Users },
    { name: "Tasks", icon: ListTodo },
    { name: "Admissions", icon: FileText },
    { name: "Documents", icon: FileText },
    { name: "Messages", icon: MessageSquare },
    { name: "Analytics", icon: BarChart3 },
  ];

  const tabs = [
    "Chart",
    "Dx (Diagnosis)",
    "Clin. Notes",
    "Allergies",
    "Vitals",
    "Physical",
    "Lab & Imaging",
    "Rx & Orders",
    "A/VS",
    "F/S Hx",
    "Vax.",
    "Other Report",
  ];

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-[#f5f7fa] dark:bg-[#111827] transition-colors duration-300">
      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen bg-gradient-to-b from-[#0d4f5c] to-[#0a3d47] shadow-2xl transition-transform duration-500 ease-in-out z-50 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{ width: "280px" }}
      >
        <div className="flex flex-col h-full py-8 relative">
          {/* Logo */}
          <div className="flex items-center gap-4 px-7 mb-8">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-600 to-emerald-500 flex items-center justify-center shadow-lg">
              <CheckCircle2 className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
              CalOne
            </h1>
          </div>

          <div className="w-full h-[1px] bg-white/10 mb-6" />

          {/* Menu */}
          <nav className="flex-1 px-4 space-y-1 overflow-y-auto scrollbar-thin">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeItem === item.name;
              return (
                <button
                  key={item.name}
                  onClick={() => setActiveItem(item.name)}
                  className={`w-full flex items-center gap-4 px-5 py-3.5 rounded-xl transition-all duration-300 group ${
                    isActive
                      ? "bg-white text-[#0d4f5c] shadow-lg"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium text-[15px]">{item.name}</span>
                </button>
              );
            })}
          </nav>

          <div className="w-full h-[1px] bg-white/10 my-6" />

          {/* Theme Toggle */}
          <div className="px-7 flex gap-2">
            <button
              onClick={() => setDarkMode(false)}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl transition-all duration-300 ${
                !darkMode
                  ? "bg-white text-[#0d4f5c] shadow-lg"
                  : "bg-white/10 text-slate-300 hover:bg-white/20"
              }`}
            >
              <Sun className="w-4 h-4" />
              <span className="text-sm font-medium">Light</span>
            </button>
            <button
              onClick={() => setDarkMode(true)}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl transition-all duration-300 ${
                darkMode
                  ? "bg-white text-[#0d4f5c] shadow-lg"
                  : "bg-white/10 text-slate-300 hover:bg-white/20"
              }`}
            >
              <Moon className="w-4 h-4" />
              <span className="text-sm font-medium">Dark</span>
            </button>
          </div>
        </div>

        {/* Sidebar Toggle */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="absolute -right-4 top-8 w-8 h-8 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
        >
          <ChevronLeft className="w-5 h-5 text-slate-600 dark:text-white" />
        </button>
      </aside>

      {/* Main Content */}
      <div
        className={`transition-all duration-500 ${
          sidebarOpen ? "ml-[280px]" : "ml-0"
        }`}
      >
        {/* Header */}
        <header className="bg-white dark:bg-[#0f1729] shadow-sm border-b border-slate-200 dark:border-slate-700/50 sticky top-0 z-40">
          <div className="flex items-center justify-between px-6 py-4">
            {/* Search */}
            <div className="flex-1 max-w-xl relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search here..."
                className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-[#1a2235] text-slate-800 dark:text-white placeholder-slate-400 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 ml-6">
              <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-[#1a2235] transition-all">
                <HelpCircle className="w-5 h-5 text-slate-600 dark:text-slate-400" />
              </button>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-[#1a2235] transition-all group">
                <Settings className="w-5 h-5 text-slate-600 dark:text-slate-400 group-hover:rotate-90 transition-all duration-300" />
              </button>
              <button className="relative w-10 h-10 flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-[#1a2235] transition-all">
                <Bell className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                {notifications > 0 && (
                  <span className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {notifications}
                  </span>
                )}
              </button>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-all group">
                <LogOut className="w-5 h-5 text-slate-600 dark:text-slate-400 group-hover:text-red-600 transition-colors" />
              </button>

              <div className="w-px h-8 bg-slate-200 dark:bg-slate-700" />

              {/* User Menu */}
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-[#1a2235] transition-all"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-emerald-500 flex items-center justify-center text-white font-semibold shadow-lg">
                    JD
                  </div>
                  <div className="text-left hidden lg:block">
                    <p className="text-sm font-semibold text-slate-800 dark:text-white">
                      Welcome, Dr. Jane Doe
                    </p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-slate-500 dark:text-slate-400" />
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Happy facility
                      </p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 transition-transform ${
                      showUserMenu ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {showUserMenu && (
                  <div className="absolute right-0 top-full mt-2 w-64 bg-white dark:bg-[#0f1729] rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700 py-2">
                    <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-700">
                      <p className="text-sm font-semibold text-slate-800 dark:text-white">
                        Dr. Jane Doe
                      </p>
                      <p className="text-xs text-slate-400 mt-1">
                        jane.doe@example.com
                      </p>
                    </div>
                    <div className="py-2">
                      <button className="w-full px-4 py-2.5 text-left text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#1a2235] flex items-center gap-3">
                        <User className="w-4 h-4" />
                        View Profile
                      </button>
                      <button className="w-full px-4 py-2.5 text-left text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#1a2235] flex items-center gap-3">
                        <Settings className="w-4 h-4" />
                        Settings
                      </button>
                    </div>
                    <div className="border-t border-slate-200 dark:border-slate-700 pt-2">
                      <button className="w-full px-4 py-2.5 text-left text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-3">
                        <LogOut className="w-4 h-4" />
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="p-8">
          {/* Breadcrumb */}
          <div className="mb-6 flex items-center gap-2 text-sm">
            <span className="text-slate-600 dark:text-slate-400">Patient</span>
            <ChevronRight className="w-4 h-4 text-slate-400" />
            <span className="text-slate-800 dark:text-white font-semibold">
              Laura Sam
            </span>
          </div>

          {/* Patient Header */}
          <div className="bg-gradient-to-r from-[#0d4f5c] to-[#0a3d47] rounded-2xl p-6 shadow-xl mb-6">
            <p className="text-slate-300 text-sm font-medium mb-4">#cal-001</p>

            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg">
                  <span className="text-2xl font-bold text-[#0d4f5c]">LS</span>
                </div>

                <div className="flex items-center gap-3">
                  <h2 className="text-2xl font-bold text-white mr-2">
                    Laura Sam
                  </h2>
                  <div className="flex items-center gap-1.5 bg-purple-500/20 px-3 py-1.5 rounded-lg border border-purple-400/30">
                    <UserCircle2 className="w-4 h-4 text-purple-300" />
                    <span className="text-sm font-medium text-purple-200">
                      10 Nov 2000 (25 yrs)
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-blue-500/20 px-3 py-1.5 rounded-lg border border-blue-400/30">
                    <User className="w-4 h-4 text-blue-300" />
                    <span className="text-sm font-medium text-blue-200">
                      Male
                    </span>
                  </div>
                  <div className="bg-orange-500/20 px-3 py-1.5 rounded-lg border border-orange-400/30">
                    <span className="text-sm font-medium text-orange-200">
                      Asian
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-red-500/20 px-3 py-1.5 rounded-lg border border-red-400/30">
                    <Droplet className="w-4 h-4 text-red-300" />
                    <span className="text-sm font-medium text-red-200">
                      O +ve
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl border border-white/20 transition-all font-medium">
                  <Edit className="w-4 h-4" />
                  Edit
                </button>
                <button className="flex items-center gap-2 px-5 py-2.5 bg-[#06b6d4] hover:bg-[#0891b2] text-white rounded-xl transition-all font-medium shadow-lg shadow-cyan-500/30">
                  Start Visit
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-6 text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <IdCard className="w-4 h-4" />
                <span className="font-medium">MRN123456</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>patient@gmail.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+91 9876543210</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+91 9876543210</span>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-white dark:bg-[#0f1729] rounded-t-2xl shadow-lg border border-slate-200 dark:border-slate-700/50 overflow-x-auto scrollbar-hide">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-200 dark:border-slate-700/50 min-w-max">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                    activeTab === tab
                      ? "bg-[#0d4f5c] text-white shadow-md"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#1a2235]"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Grid Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
            {/* Medical Summary */}
            <div className="bg-pink-50 dark:bg-pink-900/10 rounded-2xl p-5 border border-pink-200 dark:border-pink-800/30">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">
                Medical Summary
              </h3>

              <div className="bg-white dark:bg-[#0f1729] rounded-xl p-4 mb-4 border border-slate-200 dark:border-slate-700/50">
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-semibold text-slate-800 dark:text-white text-sm">
                    After visit Summary
                  </h4>
                  <button className="w-6 h-6 bg-[#0d4f5c] rounded-full flex items-center justify-center">
                    <ChevronRight className="w-4 h-4 text-white" />
                  </button>
                </div>
                <div className="border-l-4 border-purple-500 pl-3 mb-3">
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    Symptoms and recent tests indicate uncontrolled Type 2
                    Diabetes. Mild dehydration noted.
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-2">
                    No signs of acute complications.
                  </p>
                </div>
                <p className="text-xs text-slate-500 text-right">21 Nov 25</p>
              </div>

              <div className="bg-white dark:bg-[#0f1729] rounded-xl p-4 mb-4 border border-slate-200 dark:border-slate-700/50">
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-semibold text-slate-800 dark:text-white text-sm">
                    Vaccinations
                  </h4>
                  <button className="w-6 h-6 bg-[#0d4f5c] rounded-full flex items-center justify-center">
                    <ChevronRight className="w-4 h-4 text-white" />
                  </button>
                </div>
                <div className="flex gap-2">
                  <span className="px-4 py-2 bg-blue-500 text-white text-sm font-medium rounded-lg">
                    BCG
                  </span>
                  <span className="px-4 py-2 bg-blue-500 text-white text-sm font-medium rounded-lg">
                    Covishield
                  </span>
                </div>
              </div>

              <div className="bg-white dark:bg-[#0f1729] rounded-xl p-4 border border-slate-200 dark:border-slate-700/50">
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-semibold text-slate-800 dark:text-white text-sm">
                    Social History
                  </h4>
                  <button className="w-6 h-6 bg-[#0d4f5c] rounded-full flex items-center justify-center">
                    <ChevronRight className="w-4 h-4 text-white" />
                  </button>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">
                      Relationship
                    </span>
                    <span className="text-slate-800 dark:text-white font-medium">
                      Married
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">
                      Smoking
                    </span>
                    <span className="text-slate-800 dark:text-white font-medium">
                      Non-Smoker
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">
                      Alcohol
                    </span>
                    <span className="text-slate-800 dark:text-white font-medium">
                      Occasional
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">
                      Exercise
                    </span>
                    <span className="text-slate-800 dark:text-white font-medium">
                      3x/week
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">
                      Occupation
                    </span>
                    <span className="text-slate-800 dark:text-white font-medium">
                      Doctor
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Purpose of Visit */}
            <div className="bg-cyan-50 dark:bg-cyan-900/10 rounded-2xl p-5 border border-cyan-200 dark:border-cyan-800/30">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">
                Purpose of visit
              </h3>

              <div className="bg-white dark:bg-[#0f1729] rounded-xl p-4 mb-4 border border-slate-200 dark:border-slate-700/50">
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-semibold text-slate-800 dark:text-white text-sm">
                    Chief Compliant
                  </h4>
                  <button className="w-6 h-6 bg-[#0d4f5c] rounded-full flex items-center justify-center">
                    <ChevronRight className="w-4 h-4 text-white" />
                  </button>
                </div>
                <div className="border-l-4 border-cyan-500 pl-3">
                  <h5 className="font-semibold text-slate-800 dark:text-white text-sm mb-1">
                    Fever, Body Pain
                  </h5>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    It's been feeling fever for about 3 days and not getting
                    better.
                  </p>
                </div>
              </div>

              <div className="bg-white dark:bg-[#0f1729] rounded-xl p-4 border border-slate-200 dark:border-slate-700/50">
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-semibold text-slate-800 dark:text-white text-sm">
                    Current Vitals
                  </h4>
                  <button className="w-6 h-6 bg-[#0d4f5c] rounded-full flex items-center justify-center">
                    <ChevronRight className="w-4 h-4 text-white" />
                  </button>
                </div>

                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Heart className="w-4 h-4 text-red-500" />
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      Heart Rate
                    </span>
                    <span className="ml-auto px-2 py-0.5 bg-slate-100 dark:bg-slate-700 text-xs font-medium rounded">
                      Normal
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-slate-800 dark:text-white">
                    80 bpm
                  </p>
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingUp className="w-3 h-3 text-emerald-500" />
                    <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                      5% increased from last time
                    </span>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Activity className="w-4 h-4 text-purple-500" />
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      BP
                    </span>
                    <span className="ml-auto px-2 py-0.5 bg-slate-100 dark:bg-slate-700 text-xs font-medium rounded">
                      Normal
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-slate-800 dark:text-white">
                    60/100 mmHG
                  </p>
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingUp className="w-3 h-3 text-emerald-500" />
                    <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                      5% increased from last time
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Medical History */}
            <div className="bg-orange-50 dark:bg-orange-900/10 rounded-2xl p-5 border border-orange-200 dark:border-orange-800/30">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">
                Medical History
              </h3>

              <div className="bg-white dark:bg-[#0f1729] rounded-xl p-4 mb-4 border border-slate-200 dark:border-slate-700/50">
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-semibold text-slate-800 dark:text-white text-sm">
                    Existing Conditions
                  </h4>
                  <button className="w-6 h-6 bg-[#0d4f5c] rounded-full flex items-center justify-center">
                    <ChevronRight className="w-4 h-4 text-white" />
                  </button>
                </div>
                <div className="bg-orange-500 text-white rounded-xl p-3">
                  <p className="text-xs font-semibold mb-0.5">ICD-10 : E11</p>
                  <p className="font-semibold">Type 2 Diabetes</p>
                </div>
              </div>

              <div className="bg-white dark:bg-[#0f1729] rounded-xl p-4 mb-4 border border-slate-200 dark:border-slate-700/50">
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-semibold text-slate-800 dark:text-white text-sm">
                    Allergies
                  </h4>
                  <button className="w-6 h-6 bg-[#0d4f5c] rounded-full flex items-center justify-center">
                    <ChevronRight className="w-4 h-4 text-white" />
                  </button>
                </div>
                <div className="space-y-2">
                  <div className="bg-red-500 text-white rounded-xl p-3">
                    <p className="text-xs font-semibold mb-0.5">
                      ICD-10 : Z88.0
                    </p>
                    <div className="flex items-center justify-between">
                      <p className="font-semibold">Penicillin</p>
                      <span className="px-2 py-1 bg-red-700 text-xs font-bold rounded">
                        Critical
                      </span>
                    </div>
                  </div>
                  <div className="bg-red-500 text-white rounded-xl p-3">
                    <p className="text-xs font-semibold mb-0.5">
                      ICD-10 : Z88.2
                    </p>
                    <div className="flex items-center justify-between">
                      <p className="font-semibold">Sulfa Drugs</p>
                      <span className="px-2 py-1 bg-red-700 text-xs font-bold rounded">
                        Critical
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-[#0f1729] rounded-xl p-4 border border-slate-200 dark:border-slate-700/50">
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-semibold text-slate-800 dark:text-white text-sm">
                    Injuries & Surgeries
                  </h4>
                  <button className="w-6 h-6 bg-[#0d4f5c] rounded-full flex items-center justify-center">
                    <ChevronRight className="w-4 h-4 text-white" />
                  </button>
                </div>
                <div className="space-y-2">
                  <div className="bg-amber-400 text-slate-900 rounded-xl p-3">
                    <p className="text-xs font-semibold mb-0.5">ICD-10 : T31</p>
                    <p className="font-semibold">Burns</p>
                  </div>
                  <div className="bg-amber-400 text-slate-900 rounded-xl p-3">
                    <p className="text-xs font-semibold mb-0.5">ICD-10 : T90</p>
                    <p className="font-semibold">Brain Surgery</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Medication & Documents */}
            <div className="bg-emerald-50 dark:bg-emerald-900/10 rounded-2xl p-5 border border-emerald-200 dark:border-emerald-800/30">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">
                Medication & documents
              </h3>

              <div className="bg-white dark:bg-[#0f1729] rounded-xl p-4 mb-4 border border-slate-200 dark:border-slate-700/50">
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-semibold text-slate-800 dark:text-white text-sm">
                    Current Medication
                  </h4>
                  <button className="w-6 h-6 bg-[#0d4f5c] rounded-full flex items-center justify-center">
                    <ChevronRight className="w-4 h-4 text-white" />
                  </button>
                </div>
                <div className="space-y-3">
                  <div className="border-l-4 border-emerald-500 pl-3">
                    <h5 className="font-semibold text-slate-800 dark:text-white text-sm">
                      Metformin (500mg)
                    </h5>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Before food • 1-1-0-0
                    </p>
                  </div>
                  <div className="border-l-4 border-emerald-500 pl-3">
                    <h5 className="font-semibold text-slate-800 dark:text-white text-sm">
                      Lisinopril (10mg)
                    </h5>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      After food • 1-1-0-1
                    </p>
                  </div>
                  <div className="border-l-4 border-emerald-500 pl-3">
                    <h5 className="font-semibold text-slate-800 dark:text-white text-sm">
                      Atorvastatin (20mg)
                    </h5>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      With food • 1-1-0-1
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-[#0f1729] rounded-xl p-4 border border-slate-200 dark:border-slate-700/50">
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-semibold text-slate-800 dark:text-white text-sm">
                    Recent Reports
                  </h4>
                  <button className="w-6 h-6 bg-[#0d4f5c] rounded-full flex items-center justify-center">
                    <ChevronRight className="w-4 h-4 text-white" />
                  </button>
                </div>
                <div className="space-y-2">
                  {["1", "2", "3"].map((num) => (
                    <div
                      key={num}
                      className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-200 dark:border-slate-700/50"
                    >
                      <p className="text-sm font-semibold text-slate-800 dark:text-white">
                        Blood test result {num}.pdf
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Document Date: 15 Nov 25
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Open RX Pad */}
            <div className="bg-[#0d4f5c] rounded-2xl p-5 text-white">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold">Open RX Pad</h3>
                <ExternalLink className="w-5 h-5" />
              </div>

              <div className="mb-6">
                <h4 className="text-sm font-semibold mb-3 text-slate-200">
                  Appointments
                </h4>
                <div className="bg-white/10 rounded-xl p-3 backdrop-blur-sm">
                  <p className="text-xs text-slate-300 mb-2">Upcoming</p>
                  <div className="bg-purple-500/30 border-l-4 border-purple-400 rounded-lg p-3">
                    <p className="font-bold mb-1">Follow-up</p>
                    <div className="flex items-center gap-2 text-xs">
                      <Clock className="w-3 h-3" />
                      <span>Monday, Nov 18, 2025</span>
                    </div>
                    <p className="text-xs mt-1">9:00 AM - 9:30 AM</p>
                  </div>
                </div>
              </div>

              <div className="bg-cyan-400/20 border border-cyan-400/30 rounded-xl p-4 backdrop-blur-sm">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 bg-cyan-400 rounded-full flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-[#0d4f5c]" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-sm">AI Summary</h4>
                    <button className="text-xs bg-[#0d4f5c] px-3 py-1 rounded-full mt-1">
                      Follow-up
                    </button>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-slate-100 mb-3">
                  Patient Name 001 is clinically stable with normal recent
                  vitals. No new symptoms or concerns were noted in today's
                  review.
                </p>
                <p className="text-sm leading-relaxed text-slate-100">
                  Continue current medications and routine monitoring.
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* CalOne AI Button */}
      <button className="fixed bottom-8 right-8 bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-500 hover:to-cyan-500 text-white px-8 py-4 rounded-full shadow-2xl flex items-center gap-3 font-bold text-lg transition-all duration-300 hover:scale-105 z-50">
        <Sparkles className="w-6 h-6" />
        CalOne AI
      </button>

      {/* Sidebar Toggle (Closed) */}
      {!sidebarOpen && (
        <button
          onClick={() => setSidebarOpen(true)}
          className="fixed left-4 top-8 w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 z-40"
        >
          <ChevronRight className="w-5 h-5 text-slate-600 dark:text-white" />
        </button>
      )}

      {/* Styles */}
      <style jsx>{`
        .scrollbar-thin::-webkit-scrollbar {
          width: 4px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.2);
          border-radius: 10px;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
