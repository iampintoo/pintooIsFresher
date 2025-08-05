"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Eye, Compass, MapPin, Sparkles } from "lucide-react";

export default function TreasureHuntLanding() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-amber-900">
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" className="absolute inset-0">
          <defs>
            <pattern
              id="spiderweb"
              x="0"
              y="0"
              width="200"
              height="200"
              patternUnits="userSpaceOnUse"
            >
              <g stroke="rgba(255,255,255,0.3)" strokeWidth="1" fill="none">
                <line x1="100" y1="100" x2="100" y2="0" />
                <line x1="100" y1="100" x2="171" y2="29" />
                <line x1="100" y1="100" x2="200" y2="100" />
                <line x1="100" y1="100" x2="171" y2="171" />
                <line x1="100" y1="100" x2="100" y2="200" />
                <line x1="100" y1="100" x2="29" y2="171" />
                <line x1="100" y1="100" x2="0" y2="100" />
                <line x1="100" y1="100" x2="29" y2="29" />

                <circle cx="100" cy="100" r="20" />
                <circle cx="100" cy="100" r="40" />
                <circle cx="100" cy="100" r="60" />
                <circle cx="100" cy="100" r="80" />
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#spiderweb)" />
        </svg>
      </div>

      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-20 left-10 w-8 h-8 rounded-full bg-gradient-to-b from-red-500 to-white border-2 border-black animate-bounce"
          style={{ animationDelay: "0s", animationDuration: "3s" }}
        />
        <div
          className="absolute top-40 right-20 w-6 h-6 rounded-full bg-gradient-to-b from-red-500 to-white border-2 border-black animate-bounce"
          style={{ animationDelay: "1s", animationDuration: "4s" }}
        />
        <div
          className="absolute bottom-32 left-1/4 w-7 h-7 rounded-full bg-gradient-to-b from-red-500 to-white border-2 border-black animate-bounce"
          style={{ animationDelay: "2s", animationDuration: "3.5s" }}
        />

        <div className="absolute top-1/4 right-10 text-cyan-400 text-2xl animate-pulse opacity-60">
          ⚡
        </div>
        <div
          className="absolute bottom-1/3 left-16 text-cyan-400 text-xl animate-pulse opacity-50"
          style={{ animationDelay: "1s" }}
        >
          🔱
        </div>
        <div
          className="absolute top-1/2 right-1/4 text-cyan-400 text-lg animate-pulse opacity-40"
          style={{ animationDelay: "2s" }}
        >
          ◊
        </div>

        <div className="absolute top-16 right-1/3 text-amber-400 text-xl animate-pulse opacity-50">
          𓂀
        </div>
        <div
          className="absolute bottom-20 right-12 text-amber-400 text-2xl animate-pulse opacity-60"
          style={{ animationDelay: "1.5s" }}
        >
          𓁹
        </div>

        <div
          className="absolute top-1/3 left-1/3 w-4 h-4 rounded-full bg-cyan-300 opacity-30 animate-ping"
          style={{ animationDelay: "0s" }}
        />
        <div
          className="absolute top-2/3 right-1/3 w-3 h-3 rounded-full bg-cyan-300 opacity-20 animate-ping"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute bottom-1/4 left-1/2 w-5 h-5 rounded-full bg-cyan-300 opacity-25 animate-ping"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-slate-800 to-transparent">
        <svg viewBox="0 0 1200 120" className="w-full h-full">
          <path
            d="M0,120 L0,80 L100,60 L150,70 L200,50 L250,65 L300,45 L350,55 L400,40 L450,50 L500,35 L550,45 L600,30 L650,40 L700,25 L750,35 L800,20 L850,30 L900,15 L950,25 L1000,10 L1050,20 L1100,5 L1200,15 L1200,120 Z"
            fill="rgba(51, 65, 85, 0.8)"
          />

          <circle cx="300" cy="45" r="8" fill="white" opacity="0.9" />
          <ellipse cx="300" cy="40" rx="12" ry="6" fill="white" opacity="0.9" />
        </svg>
      </div>

      <div className="absolute bottom-0 right-0 opacity-20">
        <svg viewBox="0 0 400 200" className="w-96 h-48">
          <polygon
            points="50,200 150,50 250,200"
            fill="rgba(245, 158, 11, 0.6)"
          />
          <polygon
            points="200,200 280,80 360,200"
            fill="rgba(245, 158, 11, 0.4)"
          />
        </svg>
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <header className="p-6 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Compass className="w-8 h-8 text-amber-400" />
            <h1
              className="text-2xl font-bold text-amber-300"
              style={{ fontFamily: "serif" }}
            >
              Cryptic Hunt
            </h1>
          </div>
          <nav className="hidden md:flex space-x-6">
            <a
              href="#"
              className="text-amber-200 hover:text-amber-400 transition-colors"
            >
              About
            </a>
            <a
              href="#"
              className="text-amber-200 hover:text-amber-400 transition-colors"
            >
              Rules
            </a>
            <a
              href="#"
              className="text-amber-200 hover:text-amber-400 transition-colors"
            >
              Leaderboard
            </a>
          </nav>
        </header>

        <main className="flex-1 flex items-center justify-center px-6">
          <div className="text-center max-w-4xl">
            <div className="mb-8 relative">
              <Eye className="w-16 h-16 text-amber-400 mx-auto animate-pulse" />
              <div
                className="absolute inset-0 w-16 h-16 mx-auto border-2 border-amber-400 rounded-full animate-spin"
                style={{ animationDuration: "8s" }}
              />
            </div>

            <h1
              className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-amber-300 via-cyan-300 to-amber-300 bg-clip-text text-transparent"
              style={{ fontFamily: "serif" }}
            >
              The Ultimate
              <br />
              Cryptic Hunt Hunt
            </h1>

            <div className="relative mb-8 p-6 bg-gradient-to-r from-slate-800/80 to-slate-700/80 rounded-lg border border-amber-400/30 backdrop-blur-sm">
              <div className="absolute -top-2 -left-2 w-4 h-4 border-l-2 border-t-2 border-amber-400" />
              <div className="absolute -top-2 -right-2 w-4 h-4 border-r-2 border-t-2 border-amber-400" />
              <div className="absolute -bottom-2 -left-2 w-4 h-4 border-l-2 border-b-2 border-amber-400" />
              <div className="absolute -bottom-2 -right-2 w-4 h-4 border-r-2 border-b-2 border-amber-400" />

              <p
                className="text-lg md:text-xl text-amber-100 leading-relaxed"
                style={{ fontFamily: "serif" }}
              >
                Journey through the mystical realms where{" "}
                <span className="text-orange-300">Parisian rooftops</span> meet
                <span className="text-cyan-300"> sunken Atlantis</span>, where{" "}
                <span className="text-yellow-300">Pokémon</span> roam among{" "}
                <span className="text-amber-300">ancient Egyptian</span>{" "}
                treasures.
                <br />
                <span className="text-sm opacity-80">
                  Four worlds. One epic adventure. Infinite possibilities.
                </span>
              </p>
            </div>

            <Button
              size="lg"
              className="text-xl px-12 py-6 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white font-bold rounded-full shadow-2xl transform hover:scale-105 transition-all duration-300 border-2 border-amber-400"
              style={{ fontFamily: "serif" }}
            >
              <Sparkles className="w-6 h-6 mr-2" />
              Start the Hunt
              <MapPin className="w-6 h-6 ml-2" />
            </Button>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-12">
              <Card className="p-4 bg-gradient-to-b from-orange-900/60 to-red-900/60 border-orange-400/30 hover:border-orange-400 transition-all duration-300 hover:scale-105 cursor-pointer">
                <div className="text-center">
                  <div className="text-2xl mb-2">👨‍🍳</div>
                  <h3 className="text-orange-300 font-semibold">Ratatouille</h3>
                  <p className="text-xs text-orange-200 opacity-80">
                    Parisian Cuisine
                  </p>
                </div>
              </Card>

              <Card className="p-4 bg-gradient-to-b from-cyan-900/60 to-blue-900/60 border-cyan-400/30 hover:border-cyan-400 transition-all duration-300 hover:scale-105 cursor-pointer">
                <div className="text-center">
                  <div className="text-2xl mb-2">🔱</div>
                  <h3 className="text-cyan-300 font-semibold">Atlantis</h3>
                  <p className="text-xs text-cyan-200 opacity-80">
                    Lost Civilization
                  </p>
                </div>
              </Card>

              <Card className="p-4 bg-gradient-to-b from-yellow-900/60 to-red-900/60 border-yellow-400/30 hover:border-yellow-400 transition-all duration-300 hover:scale-105 cursor-pointer">
                <div className="text-center">
                  <div className="text-2xl mb-2">⚡</div>
                  <h3 className="text-yellow-300 font-semibold">Pokémon</h3>
                  <p className="text-xs text-yellow-200 opacity-80">
                    Gotta Catch 'Em
                  </p>
                </div>
              </Card>

              <Card className="p-4 bg-gradient-to-b from-amber-900/60 to-yellow-900/60 border-amber-400/30 hover:border-amber-400 transition-all duration-300 hover:scale-105 cursor-pointer">
                <div className="text-center">
                  <div className="text-2xl mb-2">𓁹</div>
                  <h3 className="text-amber-300 font-semibold">
                    Ancient Egypt
                  </h3>
                  <p className="text-xs text-amber-200 opacity-80">
                    Pharaoh's Secrets
                  </p>
                </div>
              </Card>
              <Card className="p-4 bg-gradient-to-b from-red-900/60 to-blue-900/60 border-red-400/30 hover:border-red-400 transition-all duration-300 hover:scale-105 cursor-pointer">
                <div className="text-center">
                  <div className="text-2xl mb-2">🕷️</div>
                  <h3 className="text-red-300 font-semibold">Spider-Verse</h3>
                  <p className="text-xs text-red-200 opacity-80">
                    Web of Realities
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="p-6 text-center text-amber-200/60 text-sm">
          <p>© 2024 Cryptic Hunt. All dimensions reserved.</p>
        </footer>
      </div>

      {/* Mouse Follower Effect */}
      <div
        className="fixed w-4 h-4 bg-amber-400/30 rounded-full pointer-events-none z-50 transition-all duration-100"
        style={{
          left: mousePosition.x - 8,
          top: mousePosition.y - 8,
          boxShadow: "0 0 20px rgba(245, 158, 11, 0.5)",
        }}
      />
    </div>
  );
}
