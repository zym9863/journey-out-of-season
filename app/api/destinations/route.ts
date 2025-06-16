import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const month = searchParams.get('month');
  const budget = searchParams.get('budget');
  const preferences = searchParams.get('preferences');
  const fromCity = searchParams.get('fromCity');

  // 模拟API延迟
  await new Promise(resolve => setTimeout(resolve, 1000));

  const destinations = [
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
    },
    {
      id: '5',
      name: '普吉岛',
      country: '泰国',
      offSeasonIndex: 7.2,
      priceDiscount: 30,
      crowdReduction: 40,
      weatherScore: 7.5,
      image: '/api/placeholder/300/200',
      highlights: ['雨季促销', '水果丰富', '当地体验'],
      avgTemp: '26-32°C',
      bestActivities: ['海滩漫步', '泰式按摩', '夜市美食', '岛屿游'],
      priceRange: '¥2,000-3,500'
    }
  ];

  // 根据搜索参数过滤结果
  let filteredDestinations = destinations;

  if (budget === 'budget') {
    filteredDestinations = destinations.filter(d => 
      parseInt(d.priceRange.split('-')[0].replace('¥', '').replace(',', '')) <= 4000
    );
  } else if (budget === 'luxury') {
    filteredDestinations = destinations.filter(d => 
      parseInt(d.priceRange.split('-')[0].replace('¥', '').replace(',', '')) >= 8000
    );
  }

  // 根据月份调整推荐（简单示例）
  if (month === '1' || month === '2' || month === '12') {
    // 冬季推荐温暖目的地
    filteredDestinations = filteredDestinations.filter(d => 
      ['巴厘岛', '马尔代夫', '普吉岛'].includes(d.name) || d.name === '冰岛'
    );
  }

  return NextResponse.json({
    destinations: filteredDestinations,
    searchParams: {
      month,
      budget,
      preferences: preferences?.split(',') || [],
      fromCity
    }
  });
}
