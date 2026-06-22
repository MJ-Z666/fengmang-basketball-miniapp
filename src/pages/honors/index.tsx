import { View, Text, Image } from '@tarojs/components'
import { Trophy, Medal, Award } from 'lucide-react-taro'
import { Badge } from '@/components/ui/badge'

// 荣誉数据
const honorsData = [
  { 
    id: 1, 
    title: '2024年市级青少年篮球赛冠军', 
    type: 'team', 
    image: 'https://placehold.co/300x200/333333/FF6B00?text=团队荣誉1',
    date: '2024-06'
  },
  { 
    id: 2, 
    title: '2023年省级篮球联赛亚军', 
    type: 'team', 
    image: 'https://placehold.co/300x200/333333/FF6B00?text=团队荣誉2',
    date: '2023-08'
  },
  { 
    id: 3, 
    title: '优秀学员：张小明', 
    desc: '入选省青年队', 
    type: 'personal', 
    image: 'https://placehold.co/300x200/333333/FF6B00?text=学员荣誉1',
    date: '2024-05'
  },
  { 
    id: 4, 
    title: '优秀学员：李大伟', 
    desc: '获得国家二级运动员认证', 
    type: 'personal', 
    image: 'https://placehold.co/300x200/333333/FF6B00?text=学员荣誉2',
    date: '2024-04'
  },
  { 
    id: 5, 
    title: '教练叶哥：国家一级运动员', 
    type: 'coach', 
    image: 'https://placehold.co/300x200/333333/FF6B00?text=教练荣誉',
    date: '2018'
  },
  { 
    id: 6, 
    title: '2022年锋芒杯冠军', 
    type: 'team', 
    image: 'https://placehold.co/300x200/333333/FF6B00?text=团队荣誉3',
    date: '2022-08'
  }
]

const HonorsPage = () => {
  return (
    <View className="min-h-screen bg-[#1A1A1A] pb-4">
      {/* 页面标题 */}
      <View className="px-4 pt-4 pb-2">
        <Text className="block text-xl font-bold text-[#FF6B00]">荣誉墙</Text>
        <Text className="block text-sm text-gray-400 mt-1">记录锋芒篮球中心的辉煌时刻</Text>
      </View>

      {/* 荣誉展示 */}
      <View className="px-4 mt-4">
        {honorsData.map((honor) => (
          <View key={honor.id} className="bg-[#333333] rounded-lg overflow-hidden mb-4">
            <Image 
              className="w-full h-48"
              src={honor.image}
              mode="aspectFill"
            />
            <View className="p-4">
              <View className="flex flex-row items-center justify-between mb-2">
                <View className="flex flex-row items-center">
                  {honor.type === 'team' && <Trophy size={20} color="#FF6B00" />}
                  {honor.type === 'personal' && <Medal size={20} color="#FF6B00" />}
                  {honor.type === 'coach' && <Award size={20} color="#FF6B00" />}
                  <Text className="block text-white font-semibold ml-2">{honor.title}</Text>
                </View>
                <Badge className={honor.type === 'team' ? 'bg-[#FF6B00]' : 'bg-emerald-500'}>
                  {honor.type === 'team' ? '团队' : honor.type === 'personal' ? '学员' : '教练'}
                </Badge>
              </View>
              {honor.desc && (
                <Text className="block text-sm text-gray-400">{honor.desc}</Text>
              )}
              <Text className="block text-xs text-gray-500 mt-1">{honor.date}</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  )
}

export default HonorsPage