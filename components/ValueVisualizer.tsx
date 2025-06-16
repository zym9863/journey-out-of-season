'use client';

import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { MapPin, Calendar, TrendingUp, TrendingDown, Users, Plane, Hotel, Camera, Thermometer } from 'lucide-react';

interface ComparisonData {
  destination: string;
  peakSeason: {
    month: string;
    flightPrice: number;
    hotelPrice: number;
    ticketPrice: number;
    crowdLevel: number;
    weatherScore: number;
    totalCost: number;
  };
  offSeason: {
    month: string;
    flightPrice: number;
    hotelPrice: number;
    ticketPrice: number;
    crowdLevel: number;
    weatherScore: number;
    totalCost: number;
  };
}

const MOCK_COMPARISON_DATA: ComparisonData[] = [
  {
    destination: '京都，日本',
    peakSeason: {
      month: '4月 (樱花季)',
      flightPrice: 3200,
      hotelPrice: 800,
      ticketPrice: 200,
      crowdLevel: 9,
      weatherScore: 9.5,
      totalCost: 4200
    },
    offSeason: {
      month: '1月 (冬季)',
      flightPrice: 1800,
      hotelPrice: 350,
      ticketPrice: 150,
      crowdLevel: 3,
      weatherScore: 7.8,
      totalCost: 2300
    }
  },
  {
    destination: '巴厘岛，印度尼西亚',
    peakSeason: {
      month: '7月 (干季)',
      flightPrice: 2800,
      hotelPrice: 600,
      ticketPrice: 100,
      crowdLevel: 8,
      weatherScore: 9.2,
      totalCost: 3500
    },
    offSeason: {
      month: '2月 (雨季)',
      flightPrice: 1900,
      hotelPrice: 380,
      ticketPrice: 80,
      crowdLevel: 4,
      weatherScore: 8.0,
      totalCost: 2360
    }
  },
  {
    destination: '冰岛',
    peakSeason: {
      month: '7月 (夏季)',
      flightPrice: 4500,
      hotelPrice: 1200,
      ticketPrice: 300,
      crowdLevel: 9,
      weatherScore: 8.5,
      totalCost: 6000
    },
    offSeason: {
      month: '1月 (极光季)',
      flightPrice: 2500,
      hotelPrice: 600,
      ticketPrice: 200,
      crowdLevel: 2,
      weatherScore: 6.5,
      totalCost: 3300
    }
  }
];

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'];

export function ValueVisualizer() {
  const [selectedDestination, setSelectedDestination] = useState<string>('');
  const [selectedData, setSelectedData] = useState<ComparisonData | null>(null);

  const handleDestinationSelect = (destination: string) => {
    setSelectedDestination(destination);
    const data = MOCK_COMPARISON_DATA.find(d => d.destination === destination);
    setSelectedData(data || null);
  };

  const formatPrice = (price: number) => `¥${price.toLocaleString()}`;

  const getPriceData = () => {
    if (!selectedData) return [];
    
    return [
      {
        category: '机票',
        旺季: selectedData.peakSeason.flightPrice,
        错季: selectedData.offSeason.flightPrice,
        节省: selectedData.peakSeason.flightPrice - selectedData.offSeason.flightPrice
      },
      {
        category: '酒店',
        旺季: selectedData.peakSeason.hotelPrice,
        错季: selectedData.offSeason.hotelPrice,
        节省: selectedData.peakSeason.hotelPrice - selectedData.offSeason.hotelPrice
      },
      {
        category: '门票',
        旺季: selectedData.peakSeason.ticketPrice,
        错季: selectedData.offSeason.ticketPrice,
        节省: selectedData.peakSeason.ticketPrice - selectedData.offSeason.ticketPrice
      }
    ];
  };

  const getExperienceData = () => {
    if (!selectedData) return [];
    
    return [
      {
        metric: '拥挤程度',
        旺季: selectedData.peakSeason.crowdLevel,
        错季: selectedData.offSeason.crowdLevel
      },
      {
        metric: '天气评分',
        旺季: selectedData.peakSeason.weatherScore,
        错季: selectedData.offSeason.weatherScore
      }
    ];
  };

  const getSavingsData = () => {
    if (!selectedData) return [];
    
    const totalSavings = selectedData.peakSeason.totalCost - selectedData.offSeason.totalCost;
    const savingsPercentage = (totalSavings / selectedData.peakSeason.totalCost * 100).toFixed(1);
    
    return [
      { name: '旺季费用', value: selectedData.peakSeason.totalCost, color: '#EF4444' },
      { name: '错季费用', value: selectedData.offSeason.totalCost, color: '#10B981' },
      { name: '节省金额', value: totalSavings, color: '#3B82F6' }
    ];
  };

  return (
    <div className="space-y-8">
      {/* Destination Selector */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
          <BarChart className="w-6 h-6 mr-2 text-blue-600" />
          旅行性价比可视化分析器
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <MapPin className="w-4 h-4 inline mr-1" />
              选择目的地
            </label>
            <select
              value={selectedDestination}
              onChange={(e) => handleDestinationSelect(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">选择目的地进行分析</option>
              {MOCK_COMPARISON_DATA.map(dest => (
                <option key={dest.destination} value={dest.destination}>
                  {dest.destination}
                </option>
              ))}
            </select>
          </div>
          
          {selectedData && (
            <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-2">对比时段</h4>
              <div className="flex justify-between items-center text-sm">
                <div>
                  <span className="text-red-600 font-medium">旺季：</span>
                  <span className="ml-1">{selectedData.peakSeason.month}</span>
                </div>
                <div>
                  <span className="text-green-600 font-medium">错季：</span>
                  <span className="ml-1">{selectedData.offSeason.month}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {selectedData && (
        <div className="space-y-8">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">总费用节省</p>
                  <p className="text-2xl font-bold text-green-600">
                    {formatPrice(selectedData.peakSeason.totalCost - selectedData.offSeason.totalCost)}
                  </p>
                </div>
                <TrendingDown className="w-8 h-8 text-green-600" />
              </div>
              <p className="text-xs text-gray-500 mt-2">
                节省 {((selectedData.peakSeason.totalCost - selectedData.offSeason.totalCost) / selectedData.peakSeason.totalCost * 100).toFixed(1)}%
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">人流减少</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {((selectedData.peakSeason.crowdLevel - selectedData.offSeason.crowdLevel) / selectedData.peakSeason.crowdLevel * 100).toFixed(0)}%
                  </p>
                </div>
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <p className="text-xs text-gray-500 mt-2">
                拥挤程度：{selectedData.peakSeason.crowdLevel}/10 → {selectedData.offSeason.crowdLevel}/10
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">天气对比</p>
                  <p className="text-2xl font-bold text-orange-600">
                    {selectedData.offSeason.weatherScore}
                  </p>
                </div>
                <Thermometer className="w-8 h-8 text-orange-600" />
              </div>
              <p className="text-xs text-gray-500 mt-2">
                旺季：{selectedData.peakSeason.weatherScore}/10
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">最大节省项</p>
                  <p className="text-2xl font-bold text-purple-600">机票</p>
                </div>
                <Plane className="w-8 h-8 text-purple-600" />
              </div>
              <p className="text-xs text-gray-500 mt-2">
                节省 {formatPrice(selectedData.peakSeason.flightPrice - selectedData.offSeason.flightPrice)}
              </p>
            </div>
          </div>

          {/* Price Comparison Chart */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
              <TrendingDown className="w-5 h-5 mr-2 text-green-600" />
              价格对比分析
            </h4>
            
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={getPriceData()}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="category" />
                  <YAxis tickFormatter={formatPrice} />
                  <Tooltip formatter={(value) => formatPrice(value as number)} />
                  <Legend />
                  <Bar dataKey="旺季" fill="#EF4444" />
                  <Bar dataKey="错季" fill="#10B981" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Experience Comparison */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <Users className="w-5 h-5 mr-2 text-blue-600" />
                体验对比
              </h4>
              
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={getExperienceData()}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="metric" />
                    <YAxis domain={[0, 10]} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="旺季" fill="#F59E0B" />
                    <Bar dataKey="错季" fill="#3B82F6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <TrendingUp className="w-5 h-5 mr-2 text-purple-600" />
                费用构成
              </h4>
              
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={getSavingsData()}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${formatPrice(value)}`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {getSavingsData().map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => formatPrice(value as number)} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Detailed Breakdown */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h4 className="text-xl font-bold text-gray-900 mb-6">详细对比</h4>
            
            <div className="overflow-x-auto">
              <table className="w-full table-auto">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-900">项目</th>
                    <th className="px-4 py-3 text-center text-sm font-medium text-gray-900">{selectedData.peakSeason.month}</th>
                    <th className="px-4 py-3 text-center text-sm font-medium text-gray-900">{selectedData.offSeason.month}</th>
                    <th className="px-4 py-3 text-center text-sm font-medium text-gray-900">节省金额</th>
                    <th className="px-4 py-3 text-center text-sm font-medium text-gray-900">节省比例</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <td className="px-4 py-4 flex items-center">
                      <Plane className="w-4 h-4 mr-2 text-blue-600" />
                      机票费用
                    </td>
                    <td className="px-4 py-4 text-center text-red-600 font-medium">
                      {formatPrice(selectedData.peakSeason.flightPrice)}
                    </td>
                    <td className="px-4 py-4 text-center text-green-600 font-medium">
                      {formatPrice(selectedData.offSeason.flightPrice)}
                    </td>
                    <td className="px-4 py-4 text-center font-medium">
                      {formatPrice(selectedData.peakSeason.flightPrice - selectedData.offSeason.flightPrice)}
                    </td>
                    <td className="px-4 py-4 text-center text-green-600 font-medium">
                      {(((selectedData.peakSeason.flightPrice - selectedData.offSeason.flightPrice) / selectedData.peakSeason.flightPrice) * 100).toFixed(1)}%
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-4 flex items-center">
                      <Hotel className="w-4 h-4 mr-2 text-purple-600" />
                      酒店费用
                    </td>
                    <td className="px-4 py-4 text-center text-red-600 font-medium">
                      {formatPrice(selectedData.peakSeason.hotelPrice)}
                    </td>
                    <td className="px-4 py-4 text-center text-green-600 font-medium">
                      {formatPrice(selectedData.offSeason.hotelPrice)}
                    </td>
                    <td className="px-4 py-4 text-center font-medium">
                      {formatPrice(selectedData.peakSeason.hotelPrice - selectedData.offSeason.hotelPrice)}
                    </td>
                    <td className="px-4 py-4 text-center text-green-600 font-medium">
                      {(((selectedData.peakSeason.hotelPrice - selectedData.offSeason.hotelPrice) / selectedData.peakSeason.hotelPrice) * 100).toFixed(1)}%
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-4 flex items-center">
                      <Camera className="w-4 h-4 mr-2 text-orange-600" />
                      门票费用
                    </td>
                    <td className="px-4 py-4 text-center text-red-600 font-medium">
                      {formatPrice(selectedData.peakSeason.ticketPrice)}
                    </td>
                    <td className="px-4 py-4 text-center text-green-600 font-medium">
                      {formatPrice(selectedData.offSeason.ticketPrice)}
                    </td>
                    <td className="px-4 py-4 text-center font-medium">
                      {formatPrice(selectedData.peakSeason.ticketPrice - selectedData.offSeason.ticketPrice)}
                    </td>
                    <td className="px-4 py-4 text-center text-green-600 font-medium">
                      {(((selectedData.peakSeason.ticketPrice - selectedData.offSeason.ticketPrice) / selectedData.peakSeason.ticketPrice) * 100).toFixed(1)}%
                    </td>
                  </tr>
                  <tr className="bg-gray-50 font-semibold">
                    <td className="px-4 py-4">总计</td>
                    <td className="px-4 py-4 text-center text-red-600">
                      {formatPrice(selectedData.peakSeason.totalCost)}
                    </td>
                    <td className="px-4 py-4 text-center text-green-600">
                      {formatPrice(selectedData.offSeason.totalCost)}
                    </td>
                    <td className="px-4 py-4 text-center">
                      {formatPrice(selectedData.peakSeason.totalCost - selectedData.offSeason.totalCost)}
                    </td>
                    <td className="px-4 py-4 text-center text-green-600">
                      {(((selectedData.peakSeason.totalCost - selectedData.offSeason.totalCost) / selectedData.peakSeason.totalCost) * 100).toFixed(1)}%
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
