import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { User } from "@/entities/User";
import { Leaf, Trophy, BookOpen, Award, User as UserIcon, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import LoginSelector from "./components/auth/LoginSelector";

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [showLoginSelector, setShowLoginSelector] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const currentUser = await User.me();
      setUser(currentUser);
    } catch (error) {
      setUser(null);
    }
    setLoading(false);
  };

  const handleLogout = async () => {
    await User.logout();
    setUser(null);
  };

  const navigationItems = [
    { name: "Home", url: createPageUrl("Home"), icon: Leaf },
    { name: "Lessons", url: createPageUrl("Lessons"), icon: BookOpen },
    { name: "Quiz", url: createPageUrl("Quiz"), icon: Award },
    { name: "Leaderboard", url: createPageUrl("Leaderboard"), icon: Trophy },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-emerald-50">
      <style>
        {`
          :root {
            --primary-green: #16a34a;
            --primary-blue: #0ea5e9;
            --dark-green: #166534;
            --light-green: #dcfce7;
            --accent-blue: #e0f2fe;
          }
          
          .earth-gradient {
            background: linear-gradient(135deg, var(--primary-green) 0%, var(--primary-blue) 100%);
          }
          
          .nature-shadow {
            box-shadow: 0 10px 25px rgba(22, 163, 74, 0.15);
          }
          
          .floating-animation {
            animation: float 3s ease-in-out infinite;
          }
          
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
          }
        `}
      </style>
      
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-green-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to={createPageUrl("Home")} className="flex items-center space-x-3 group">
              <div className="w-10 h-10 earth-gradient rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                EarthED
              </span>
            </Link>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navigationItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.url}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 ${
                    location.pathname === item.url
                      ? 'bg-gradient-to-r from-green-100 to-blue-100 text-green-700'
                      : 'text-gray-600 hover:text-green-600 hover:bg-green-50'
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  <span className="font-medium">{item.name}</span>
                </Link>
              ))}
            </nav>

            {/* User Menu */}
            <div className="flex items-center space-x-4">
              {loading ? (
                <div className="w-8 h-8 animate-spin rounded-full border-2 border-green-300 border-t-transparent" />
              ) : user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="flex items-center space-x-2 border-green-200 hover:border-green-400">
                      <UserIcon className="w-4 h-4" />
                      <span className="hidden sm:inline">{user.full_name}</span>
                      <div className="w-6 h-6 bg-gradient-to-r from-green-400 to-blue-400 rounded-full flex items-center justify-center text-xs text-white font-bold">
                        {user.points}
                      </div>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <div className="px-2 py-1.5 text-sm text-gray-500">
                      Signed in as {user.role}
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link to={createPageUrl("Profile")} className="w-full">
                        <UserIcon className="w-4 h-4 mr-2" />
                        Profile & Badges
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                      <LogOut className="w-4 h-4 mr-2" />
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button 
                  onClick={() => setShowLoginSelector(true)}
                  className="earth-gradient text-white hover:scale-105 transition-transform duration-300 nature-shadow"
                >
                  Sign In
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden border-t border-green-100 bg-white/95">
          <div className="flex justify-around py-2">
            {navigationItems.map((item) => (
              <Link
                key={item.name}
                to={item.url}
                className={`flex flex-col items-center space-y-1 px-3 py-2 rounded-lg ${
                  location.pathname === item.url
                    ? 'text-green-600'
                    : 'text-gray-600'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-xs font-medium">{item.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Login Selector Modal */}
      <LoginSelector 
        isOpen={showLoginSelector} 
        onClose={() => setShowLoginSelector(false)}
        onLoginSuccess={() => { // Keep onLoginSuccess to re-check auth status after any successful login from selector
          setShowLoginSelector(false);
          checkAuthStatus();
        }}
      />
    </div>
  );
}