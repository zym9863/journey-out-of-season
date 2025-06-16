'use client';

import React, { useState } from 'react';
import { Search, Calendar, DollarSign, MapPin, TrendingDown, Users, Sun, Snowflake } from 'lucide-react';
import { RecommendationEngine } from '@/components/RecommendationEngine';
import { ValueVisualizer } from '@/components/ValueVisualizer';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'recommend' | 'analyze'>('recommend');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-green-500 rounded-lg flex items-center justify-center">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">错季之旅</h1>
            </div>
            <nav className="flex space-x-4">
              <button
                onClick={() => setActiveTab('recommend')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${ 
                  activeTab === 'recommend' 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                智能推荐
              </button>
              <button
                onClick={() => setActiveTab('analyze')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeTab === 'analyze' 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                价值分析
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            发现错季出行的
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-600">
              价值洼地
            </span>
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            基于智能算法分析，为您推荐最佳错季旅行目的地，享受高性价比的旅行体验
          </p>
          
          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <TrendingDown className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">价格优势</h3>
              <p className="text-gray-600 text-sm">相比旺季节省30-70%的旅行成本</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">避开人群</h3>
              <p className="text-gray-600 text-sm">享受更宁静的旅行体验</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <Sun className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">独特体验</h3>
              <p className="text-gray-600 text-sm">发现目的地不同季节的魅力</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {activeTab === 'recommend' ? (
          <RecommendationEngine />
        ) : (
          <ValueVisualizer />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p>&copy; 2025 错季之旅. 探索世界，发现价值.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
