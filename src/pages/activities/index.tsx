import { View, Text } from '@tarojs/components'
import { Calendar, MapPin } from 'lucide-react-taro'
import { Badge } from '@/components/ui/badge'

// 活动数据
const activitiesData = [
  {
    id: 1,
    title: '2024暑期篮球训练营',
    type: 'training',
    status: 'ongoing',
    date: '2024-07-01 ~ 2024-07-31',
    location: '锋芒篮球中心',
    desc: '为期一个月的暑期篮球训练营，包括基础技能训练、战术训练、体能训练等。'
  },
  {
    id: 2,
    title: '锋芒杯青少年篮球赛',
    type: 'competition',
    status: 'upcoming',
    date: '2024-08-15 ~ 2024-08-20',
    location: '锋芒篮球中心',
    desc: '面向6-16岁青少年的篮球比赛，分为个人赛和团队赛两个项目。'
  },
  {
    id: 3,
    title: '中秋假期训练安排',
    type: 'notice',
    status: 'notice',
    date: '2024-09-15',
    location: '',
    desc: '中秋假期期间，场馆照常开放，训练课程正常进行。'
  },
  {
    id: 4,
    title: '国庆篮球嘉年华',
    type: 'activity',
    status: 'upcoming',
    date: '2024-10-01 ~ 2024-10-03',
    location: '锋芒篮球中心',
    desc: '国庆期间举办篮球嘉年华活动，包括趣味比赛、技能挑战、亲子互动等。'
  },
  {
    id: 5,
    title: '教练叶哥个人技术分享会',
    type: 'training',
    status: 'upcoming',
    date: '2024-06-25',
    location: '锋芒篮球中心会议室',
    desc: '国家一级运动员叶哥将分享个人篮球技术和比赛经验。'
  }
]

const ActivitiesPage = () => {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'ongoing':
        return <Badge className="bg-[#FF6B00]">进行中</Badge>
      case 'upcoming':
        return <Badge className="bg-emerald-500">即将开始</Badge>
      case 'notice':
        return <Badge className="bg-amber-500">通知</Badge>
      default:
        return <Badge className="bg-gray-500">未知</Badge>
    }
  }

  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'training':
        return <Badge className="bg-[#1A1A1A] border border-[#FF6B00]">训练营</Badge>
      case 'competition':
        return <Badge className="bg-[#1A1A1A] border border-[#FF6B00]">赛事</Badge>
      case 'notice':
        return <Badge className="bg-[#1A1A1A] border border-[#FF6B00]">通知</Badge>
      case 'activity':
        return <Badge className="bg-[#1A1A1A] border border-[#FF6B00]">活动</Badge>
      default:
        return null
    }
  }

  return (
    <View className="min-h-screen bg-[#1A1A1A] pb-4">
      {/* 页面标题 */}
      <View className="px-4 pt-4 pb-2">
        <Text className="block text-xl font-bold text-[#FF6B00]">近期活动</Text>
        <Text className="block text-sm text-gray-400 mt-1">了解锋芒篮球中心的最新动态</Text>
      </View>

      {/* 活动列表 */}
      <View className="px-4 mt-4">
        {activitiesData.map((activity) => (
          <View key={activity.id} className="bg-[#333333] rounded-lg p-4 mb-4">
            <View className="flex flex-row items-center justify-between mb-3">
              <Text className="block text-lg font-semibold text-white">{activity.title}</Text>
              {getStatusBadge(activity.status)}
            </View>

            <View className="flex flex-row gap-2 mb-3">
              {getTypeBadge(activity.type)}
            </View>

            <View className="flex flex-row items-center mb-2">
              <Calendar size={16} color="#FF6B00" />
              <Text className="block text-sm text-gray-300 ml-2">{activity.date}</Text>
            </View>

            {activity.location && (
              <View className="flex flex-row items-center mb-2">
                <MapPin size={16} color="#FF6B00" />
                <Text className="block text-sm text-gray-300 ml-2">{activity.location}</Text>
              </View>
            )}

            <Text className="block text-sm text-gray-400 mt-2">{activity.desc}</Text>
          </View>
        ))}
      </View>
    </View>
  )
}

export default ActivitiesPage