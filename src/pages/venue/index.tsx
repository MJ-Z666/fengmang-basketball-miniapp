import { View, Text, Swiper, SwiperItem, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { Phone, MapPin, Clock, Calendar, Trophy, ChevronRight } from 'lucide-react-taro'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'

// 场馆轮播图
const venueImages = [
  'https://coze-coding-project.tos.coze.site/coze_storage_7654044974438416384/venue/venue1_2f509022.jpg?sign=1784992186-eb9ff5bdde-0-5ae0e996b346e5e3023030034bd48e4ec785dc4c3aeba72ebd7ec6156d730933',
  'https://coze-coding-project.tos.coze.site/coze_storage_7654044974438416384/venue/venue2_c29d1099.jpg?sign=1784992186-eaeedab6cb-0-fc1b4b6e0742acaddfe3d8898227e54c358ccd8605e18103f4fbd72a0e6d878a'
]

// 课程数据
const courses = [
  { name: '青训基础班', age: '6-12岁', price: '2000元/期', desc: '篮球基础技能训练' },
  { name: '青训提高班', age: '12-16岁', price: '3000元/期', desc: '进阶技巧与战术训练' },
  { name: '成人培训班', age: '16岁以上', price: '1500元/期', desc: '成人篮球技能提升' }
]

// 荣誉数据
const honors = [
  { title: '2024年市级青少年篮球赛冠军', type: 'team' },
  { title: '2023年省级篮球联赛亚军', type: 'team' },
  { title: '优秀学员：张小明（入选省队）', type: 'personal' },
  { title: '优秀学员：李大伟（国家二级运动员）', type: 'personal' }
]

// 活动数据
const activities = [
  { title: '2024暑期篮球训练营', date: '2024-07-01', status: 'ongoing' },
  { title: '锋芒杯青少年篮球赛', date: '2024-08-15', status: 'upcoming' },
  { title: '中秋假期训练安排', date: '2024-09-15', status: 'notice' }
]

const VenuePage = () => {
  const handleCall = () => {
    Taro.makePhoneCall({ phoneNumber: '0314-2521700' })
  }

  const handleNavigation = () => {
    // 承德市双桥区红石砬沟建材市场院内
    Taro.openLocation({
      latitude: 41.0,
      longitude: 117.9,
      name: '锋芒篮球中心',
      address: '河北省承德市双桥区红石砬沟建材市场院内',
      scale: 18
    })
  }

  const handleNavigateTo = (path: string) => {
    Taro.navigateTo({ url: path })
  }

  return (
    <View className="min-h-screen bg-[#1A1A1A] pb-4">
      {/* 场馆轮播图 */}
      <View className="w-full">
        <Swiper
          className="w-full h-56"
          autoplay
          interval={4000}
          duration={500}
          circular
          indicatorDots
          indicatorColor="#999999"
          indicatorActiveColor="#FF6B00"
        >
          {venueImages.map((img, index) => (
            <SwiperItem key={index} className="w-full h-full">
              <Image className="w-full h-full" src={img} mode="aspectFill" />
            </SwiperItem>
          ))}
        </Swiper>
      </View>

      {/* 场馆信息卡片 */}
      <View className="px-4 mt-4">
        <View className="bg-[#333333] rounded-lg p-4">
          <Text className="block text-xl font-bold text-[#FF6B00] mb-3">锋芒篮球中心</Text>
          
          <View className="flex flex-row items-center mb-2" onClick={handleNavigation}>
            <MapPin size={16} color="#FF6B00" />
            <Text className="block text-sm text-gray-300 ml-2">河北省承德市双桥区红石砬沟建材市场院内</Text>
          </View>
          
          <View className="flex flex-row items-center mb-2">
            <Clock size={16} color="#FF6B00" />
            <Text className="block text-sm text-gray-300 ml-2">营业时间：周一至周日 09:00-21:00</Text>
          </View>
          
          <View className="flex flex-row items-center mb-4" onClick={handleCall}>
            <Phone size={16} color="#FF6B00" />
            <Text className="block text-sm text-gray-300 ml-2">联系电话：0314-2521700</Text>
          </View>

          <View className="flex flex-row gap-3">
            <View className="flex-1">
              <Button className="w-full bg-[#FF6B00]" onClick={handleCall}>
                <Text className="text-white text-sm">拨打电话</Text>
              </Button>
            </View>
            <View className="flex-1">
              <Button className="w-full bg-[#FF6B00]" onClick={handleNavigation}>
                <Text className="text-white text-sm">地图导航</Text>
              </Button>
            </View>
          </View>
        </View>
      </View>

      {/* 课程介绍 */}
      <View className="px-4 mt-4">
        <View className="bg-[#333333] rounded-lg p-4">
          <View className="flex flex-row items-center justify-between mb-3">
            <Text className="block text-lg font-semibold text-white">课程介绍</Text>
            <ChevronRight size={20} color="#FF6B00" onClick={() => handleNavigateTo('/pages/courses/index')} />
          </View>
          
          <View className="mb-4">
            <Text className="block text-sm text-gray-400 mb-2">师资力量</Text>
            <View className="bg-[#1A1A1A] rounded-lg p-3">
              <Text className="block text-[#FF6B00] font-semibold">主教练：叶哥</Text>
              <Text className="block text-sm text-gray-300">国家一级篮球运动员，10年执教经验</Text>
            </View>
          </View>

          <Separator className="bg-[#444444] my-3" />

          <Text className="block text-sm text-gray-400 mb-2">课程体系</Text>
          {courses.map((course, index) => (
            <View key={index} className="bg-[#1A1A1A] rounded-lg p-3 mb-2">
              <View className="flex flex-row items-center justify-between">
                <Text className="block text-white font-semibold">{course.name}</Text>
                <Badge className="bg-[#FF6B00] text-white">{course.price}</Badge>
              </View>
              <Text className="block text-sm text-gray-400 mt-1">适龄：{course.age}</Text>
              <Text className="block text-sm text-gray-400">{course.desc}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* 荣誉墙预览 */}
      <View className="px-4 mt-4">
        <View className="bg-[#333333] rounded-lg p-4">
          <View className="flex flex-row items-center justify-between mb-3">
            <Text className="block text-lg font-semibold text-white">荣誉墙</Text>
            <ChevronRight size={20} color="#FF6B00" onClick={() => handleNavigateTo('/pages/honors/index')} />
          </View>
          {honors.slice(0, 3).map((honor, index) => (
            <View key={index} className="flex flex-row items-center mb-2">
              <Trophy size={16} color="#FF6B00" />
              <Text className="block text-sm text-gray-300 ml-2">{honor.title}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* 近期活动预览 */}
      <View className="px-4 mt-4">
        <View className="bg-[#333333] rounded-lg p-4">
          <View className="flex flex-row items-center justify-between mb-3">
            <Text className="block text-lg font-semibold text-white">近期活动</Text>
            <ChevronRight size={20} color="#FF6B00" onClick={() => handleNavigateTo('/pages/activities/index')} />
          </View>
          {activities.map((activity, index) => (
            <View key={index} className="flex flex-row items-center justify-between mb-2">
              <View className="flex flex-row items-center">
                <Calendar size={16} color="#FF6B00" />
                <Text className="block text-sm text-gray-300 ml-2">{activity.title}</Text>
              </View>
              <Badge className={activity.status === 'ongoing' ? 'bg-[#FF6B00]' : 'bg-gray-600'}>
                {activity.status === 'ongoing' ? '进行中' : activity.status === 'upcoming' ? '即将开始' : '通知'}
              </Badge>
            </View>
          ))}
        </View>
      </View>
    </View>
  )
}

export default VenuePage