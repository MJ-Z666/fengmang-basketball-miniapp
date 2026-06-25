import { View, Text, Image, Swiper, SwiperItem } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { MapPin, Phone, Clock, CalendarDays } from 'lucide-react-taro'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

// 场馆图片
const venueImages = [
  'https://placehold.co/750x400/333333/FF6B00?text=场馆外景',
  'https://placehold.co/750x400/333333/FF6B00?text=训练场地',
  'https://placehold.co/750x400/333333/FF6B00?text=休息区',
  'https://placehold.co/750x400/333333/FF6B00?text=更衣室'
]

// 场馆设施
const facilities = [
  '专业篮球场地',
  '标准比赛篮筐',
  '休息等候区',
  '更衣淋浴设施',
  '专业训练器材',
  '空调系统'
]

const VenueDetailPage = () => {
  const handleCall = () => {
    Taro.makePhoneCall({ phoneNumber: '0314-2521700' })
  }

  const handleNavigation = () => {
    Taro.openLocation({
      latitude: 41.0,
      longitude: 117.9,
      name: '锋芒篮球中心',
      address: '河北省承德市双桥区红石砬沟建材市场院内',
      scale: 18
    })
  }

  const handleNavigateToTrial = () => {
    Taro.navigateTo({ url: '/pages/trial-booking/index' })
  }

  return (
    <View className="min-h-screen bg-[#1A1A1A] pb-20">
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

      {/* 场馆信息 */}
      <View className="px-4 mt-4">
        <View className="bg-[#333333] rounded-lg p-4">
          <Text className="block text-xl font-bold text-[#FF6B00] mb-3">锋芒篮球中心</Text>
          <Text className="block text-sm text-gray-400 mb-4">
            专业篮球训练场馆，为青少年和成人提供优质的篮球培训服务。
          </Text>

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
                <Phone size={16} color="#fff" className="mr-1" />
                <Text className="text-white">拨打电话</Text>
              </Button>
            </View>
            <View className="flex-1">
              <Button className="w-full bg-[#1A1A1A] border border-[#FF6B00]" onClick={handleNavigation}>
                <MapPin size={16} color="#FF6B00" className="mr-1" />
                <Text className="text-[#FF6B00]">地图导航</Text>
              </Button>
            </View>
          </View>
        </View>
      </View>

      {/* 场馆设施 */}
      <View className="px-4 mt-4">
        <View className="bg-[#333333] rounded-lg p-4">
          <Text className="block text-lg font-semibold text-[#FF6B00] mb-3">场馆设施</Text>
          <View className="flex flex-row gap-2 flex-wrap">
            {facilities.map((facility, index) => (
              <Badge key={index} className="bg-[#1A1A1A] border border-[#FF6B00]">
                <Text className="text-xs">{facility}</Text>
              </Badge>
            ))}
          </View>
        </View>
      </View>

      {/* 预约试课 */}
      <View className="px-4 mt-4">
        <View className="bg-[#333333] rounded-lg p-4">
          <Text className="block text-lg font-semibold text-white mb-3">欢迎参观体验</Text>
          <Text className="block text-sm text-gray-400 mb-4">
            如果您对我们的场馆感兴趣，欢迎预约试课或实地参观。
          </Text>
          <Button className="w-full bg-[#FF6B00]" onClick={handleNavigateToTrial}>
            <CalendarDays size={16} color="#fff" className="mr-1" />
            <Text className="text-white">预约试课</Text>
          </Button>
        </View>
      </View>
    </View>
  )
}

export default VenueDetailPage