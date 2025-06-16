'use client';

import React, { useState } from 'react';
import { Search, Calendar, DollarSign, MapPin, Star, TrendingDown, Users, Thermometer } from 'lucide-react';

interface TravelPreferences {
  month: string;
  budget: string;
  preferences: string[];
  fromCity: string;
}

interface Destination {
  id: string;
  name: string;
  country: string;
  offSeasonIndex: number;
  priceDiscount: number;
  crowdReduction: number;
  weatherScore: number;
  image: string;
  highlights: string[];
  avgTemp: string;
  bestActivities: string[];
  priceRange: string;
}

const MOCK_DESTINATIONS: Destination[] = [
  {
    id: '1',
    name: '京都',
    country: '日本',
    offSeasonIndex: 8.5,
    priceDiscount: 45,
    crowdReduction: 60,
    weatherScore: 7.8,
    image: '/api/placeholder/300/200',
    highlights: ['古寺参观', '枫叶季结束后的宁静', '温泉体验'],
    avgTemp: '8-15°C',
    bestActivities: ['寺庙巡礼', '传统工艺体验', '温泉', '怀石料理'],
    priceRange: '¥3,000-5,000'
  },
  {
    id: '2',
    name: '巴厘岛',
    country: '印度尼西亚',
    offSeasonIndex: 7.8,
    priceDiscount: 35,
    crowdReduction: 50,
    weatherScore: 8.2,
    image: '/api/placeholder/300/200',
    highlights: ['雨季间隙的绿意盎然', '超值度假村', '人少景美'],
    avgTemp: '24-30°C',
    bestActivities: ['冲浪', '瑜伽', '传统按摩', '火山徒步'],
    priceRange: '¥2,500-4,000'
  },
  {
    id: '3',
    name: '冰岛',
    country: '冰岛',
    offSeasonIndex: 9.2,
    priceDiscount: 55,
    crowdReduction: 75,
    weatherScore: 6.5,
    image: '/api/placeholder/300/200',
    highlights: ['极光最佳观赏期', '冰洞探险', '温泉人少'],
    avgTemp: '-2-3°C',
    bestActivities: ['极光观赏', '冰洞探险', '蓝湖温泉', '冰川徒步'],
    priceRange: '¥6,000-9,000'
  },
  {
    id: '4',
    name: '马尔代夫',
    country: '马尔代夫',
    offSeasonIndex: 7.5,
    priceDiscount: 40,
    crowdReduction: 45,
    weatherScore: 7.9,
    image: '/api/placeholder/300/200',
    highlights: ['度假村大幅降价', '适合潜水', '人少私密'],
    avgTemp: '26-30°C',
    bestActivities: ['潜水', '海钓', '水上运动', '岛屿跳跃'],
    priceRange: '¥8,000-15,000'
  }
];

export function RecommendationEngine() {
  const [preferences, setPreferences] = useState<TravelPreferences>({
    month: '',
    budget: '',
    preferences: [],
    fromCity: ''
  });
  
  const [recommendations, setRecommendations] = useState<Destination[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const budgetOptions = [
    { value: 'budget', label: '经济型 (¥2,000-4,000)' },
    { value: 'mid', label: '中档 (¥4,000-8,000)' },
    { value: 'luxury', label: '豪华 (¥8,000+)' }
  ];

  const preferenceOptions = [
    '自然风光', '历史文化', '美食体验', '冒险运动', 
    '海滩度假', '都市探索', '温泉养生', '极光观赏'
  ];

  const monthOptions = [
    { value: '1', label: '1月' }, { value: '2', label: '2月' }, { value: '3', label: '3月' },
    { value: '4', label: '4月' }, { value: '5', label: '5月' }, { value: '6', label: '6月' },
    { value: '7', label: '7月' }, { value: '8', label: '8月' }, { value: '9', label: '9月' },
    { value: '10', label: '10月' }, { value: '11', label: '11月' }, { value: '12', label: '12月' }
  ];

  const handleSearch = async () => {
    if (!preferences.month || !preferences.budget) {
      alert('请选择出行月份和预算范围');
      return;
    }

    setIsLoading(true);
    
    try {
      const queryParams = new URLSearchParams({
        month: preferences.month,
        budget: preferences.budget,
        preferences: preferences.preferences.join(','),
        fromCity: preferences.fromCity || ''
      });

      const response = await fetch(`/api/destinations?${queryParams}`);
      const data = await response.json();
      
      setRecommendations(data.destinations || []);
    } catch (error) {
      console.error('获取推荐失败:', error);
      alert('获取推荐失败，请稍后重试');
    } finally {
      setIsLoading(false);
    }
  };

  const togglePreference = (pref: string) => {
    setPreferences(prev => ({
      ...prev,
      preferences: prev.preferences.includes(pref)
        ? prev.preferences.filter(p => p !== pref)
        : [...prev.preferences, pref]
    }));
  };

  return (
    <div className="space-y-8">
      {/* Search Form */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
          <Search className="w-6 h-6 mr-2 text-blue-600" />
          智能错季目的地推荐
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {/* 出发城市 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <MapPin className="w-4 h-4 inline mr-1" />
              出发城市
            </label>
            <input
              type="text"
              value={preferences.fromCity}
              onChange={(e) => setPreferences(prev => ({ ...prev, fromCity: e.target.value }))}
              placeholder="例如：北京"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* 出行月份 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Calendar className="w-4 h-4 inline mr-1" />
              出行月份
            </label>
            <select
              value={preferences.month}
              onChange={(e) => setPreferences(prev => ({ ...prev, month: e.target.value }))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">选择月份</option>
              {monthOptions.map(month => (
                <option key={month.value} value={month.value}>
                  {month.label}
                </option>
              ))}
            </select>
          </div>

          {/* 预算范围 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <DollarSign className="w-4 h-4 inline mr-1" />
              预算范围
            </label>
            <select
              value={preferences.budget}
              onChange={(e) => setPreferences(prev => ({ ...prev, budget: e.target.value }))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">选择预算</option>
              {budgetOptions.map(budget => (
                <option key={budget.value} value={budget.value}>
                  {budget.label}
                </option>
              ))}
            </select>
          </div>

          {/* 搜索按钮 */}
          <div className="flex items-end">
            <button
              onClick={handleSearch}
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-blue-600 to-green-600 text-white py-2 px-4 rounded-lg hover:from-blue-700 hover:to-green-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Search className="w-4 h-4 mr-2" />
                  智能推荐
                </>
              )}
            </button>
          </div>
        </div>

        {/* 旅行偏好 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">旅行偏好 (可多选)</label>
          <div className="flex flex-wrap gap-2">
            {preferenceOptions.map(pref => (
              <button
                key={pref}
                onClick={() => togglePreference(pref)}
                className={`px-3 py-1 rounded-full text-sm transition-colors ${
                  preferences.preferences.includes(pref)
                    ? 'bg-blue-100 text-blue-700 border-blue-200'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                } border`}
              >
                {pref}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results */}
      {recommendations.length > 0 && (
        <div className="space-y-6">
          <h4 className="text-xl font-bold text-gray-900">为您推荐的错季目的地</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recommendations.map(dest => (
              <div key={dest.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="h-48 bg-gradient-to-r from-blue-500 to-green-500 relative">
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                    <span className="text-sm font-bold text-gray-900">错季指数 {dest.offSeasonIndex}</span>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <h5 className="text-2xl font-bold text-white">{dest.name}</h5>
                    <p className="text-white/80">{dest.country}</p>
                  </div>
                </div>
                
                <div className="p-6">
                  {/* 价值指标 */}
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="text-center">
                      <div className="flex items-center justify-center mb-1">
                        <TrendingDown className="w-4 h-4 text-green-600" />
                      </div>
                      <div className="text-lg font-bold text-green-600">-{dest.priceDiscount}%</div>
                      <div className="text-xs text-gray-500">价格优势</div>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center mb-1">
                        <Users className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="text-lg font-bold text-blue-600">-{dest.crowdReduction}%</div>
                      <div className="text-xs text-gray-500">人流减少</div>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center mb-1">
                        <Thermometer className="w-4 h-4 text-orange-600" />
                      </div>
                      <div className="text-lg font-bold text-orange-600">{dest.weatherScore}</div>
                      <div className="text-xs text-gray-500">天气评分</div>
                    </div>
                  </div>

                  {/* 基本信息 */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">平均气温</span>
                      <span className="text-sm font-medium">{dest.avgTemp}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">价格区间</span>
                      <span className="text-sm font-medium">{dest.priceRange}</span>
                    </div>
                  </div>

                  {/* 亮点 */}
                  <div className="mt-4">
                    <h6 className="text-sm font-medium text-gray-900 mb-2">错季亮点</h6>
                    <div className="space-y-1">
                      {dest.highlights.map((highlight, idx) => (
                        <div key={idx} className="flex items-center text-sm text-gray-600">
                          <Star className="w-3 h-3 text-yellow-500 mr-2 flex-shrink-0" />
                          {highlight}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 推荐活动 */}
                  <div className="mt-4">
                    <h6 className="text-sm font-medium text-gray-900 mb-2">推荐活动</h6>
                    <div className="flex flex-wrap gap-1">
                      {dest.bestActivities.map((activity, idx) => (
                        <span key={idx} className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded">
                          {activity}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
