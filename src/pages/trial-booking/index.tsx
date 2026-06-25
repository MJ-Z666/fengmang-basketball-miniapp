import { View, Text, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState } from 'react'
import { Phone, QrCode } from 'lucide-react-taro'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Network } from '@/network'

const TrialBookingPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    height: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async () => {
    // 验证表单
    if (!formData.name.trim()) {
      Taro.showToast({ title: '请输入姓名', icon: 'none' })
      return
    }
    if (!formData.age.trim()) {
      Taro.showToast({ title: '请输入年龄', icon: 'none' })
      return
    }
    if (!formData.height.trim()) {
      Taro.showToast({ title: '请输入身高', icon: 'none' })
      return
    }

    setIsSubmitting(true)

    try {
      // 调用后端接口提交数据
      const res = await Network.request({
        url: '/api/trial-booking',
        method: 'POST',
        data: {
          name: formData.name,
          age: formData.age,
          height: formData.height,
          phone: Taro.getStorageSync('userInfo')?.phone || ''
        }
      })

      console.log('试课预约响应:', res.data)

      // 保存到本地存储
      const bookings = Taro.getStorageSync('trialBookings') || []
      bookings.push({
        ...formData,
        id: Date.now(),
        status: 'pending',
        createTime: new Date().toISOString()
      })
      Taro.setStorageSync('trialBookings', bookings)

      Taro.showToast({ title: '预约成功，工作人员将尽快联系您', icon: 'success', duration: 2000 })
      
      // 清空表单
      setFormData({ name: '', age: '', height: '' })

      // 返回上一页
      setTimeout(() => {
        Taro.navigateBack()
      }, 2000)
    } catch (error) {
      console.error('预约失败', error)
      Taro.showToast({ title: '预约失败，请稍后重试', icon: 'none' })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleCall = () => {
    Taro.makePhoneCall({ phoneNumber: '15632408884' })
  }

  const handleCopyWechat = () => {
    Taro.setClipboardData({ data: '15632408884' })
    Taro.showToast({ title: '微信号已复制', icon: 'success' })
  }

  return (
    <View className="min-h-screen bg-[#1A1A1A] pb-20">
      {/* 页面标题 */}
      <View className="px-4 pt-4 pb-2">
        <Text className="block text-xl font-bold text-[#FF6B00]">试训预约</Text>
        <Text className="block text-sm text-gray-400 mt-1">填写以下信息，工作人员将尽快联系您安排试课</Text>
      </View>

      {/* 表单区域 */}
      <View className="px-4 mt-4">
        <View className="bg-[#333333] rounded-lg p-4">
          {/* 姓名 */}
          <View className="mb-4">
            <Label className="text-white mb-2 block">孩子姓名</Label>
            <View className="bg-[#1A1A1A] rounded-lg px-4 py-3">
              <Input
                className="w-full bg-transparent text-white"
                placeholder="请输入孩子姓名"
                value={formData.name}
                onInput={(e) => handleInputChange('name', e.detail.value)}
              />
            </View>
          </View>

          {/* 年龄 */}
          <View className="mb-4">
            <Label className="text-white mb-2 block">年龄</Label>
            <View className="bg-[#1A1A1A] rounded-lg px-4 py-3">
              <Input
                className="w-full bg-transparent text-white"
                placeholder="请输入年龄（如：10岁）"
                value={formData.age}
                onInput={(e) => handleInputChange('age', e.detail.value)}
              />
            </View>
          </View>

          {/* 身高 */}
          <View className="mb-4">
            <Label className="text-white mb-2 block">身高</Label>
            <View className="bg-[#1A1A1A] rounded-lg px-4 py-3">
              <Input
                className="w-full bg-transparent text-white"
                placeholder="请输入身高（如：150cm）"
                value={formData.height}
                onInput={(e) => handleInputChange('height', e.detail.value)}
              />
            </View>
          </View>

          {/* 提交按钮 */}
          <Button 
            className="w-full bg-[#FF6B00] mt-4" 
            disabled={isSubmitting}
            onClick={handleSubmit}
          >
            <Text className="text-white">{isSubmitting ? '提交中...' : '提交预约'}</Text>
          </Button>
        </View>
      </View>

      {/* 联系方式 */}
      <View className="px-4 mt-4">
        <View className="bg-[#333333] rounded-lg p-4">
          <Text className="block text-lg font-semibold text-[#FF6B00] mb-3">联系方式</Text>
          
          {/* 电话 */}
          <View className="flex flex-row items-center justify-between mb-3" onClick={handleCall}>
            <View className="flex flex-row items-center">
              <Phone size={20} color="#FF6B00" />
              <Text className="block text-sm text-gray-300 ml-2">电话：15632408884</Text>
            </View>
            <Button className="bg-[#FF6B00]" size="sm">
              <Text className="text-white text-xs">拨打</Text>
            </Button>
          </View>

          {/* 微信 */}
          <View className="flex flex-row items-center justify-between" onClick={handleCopyWechat}>
            <View className="flex flex-row items-center">
              <QrCode size={20} color="#FF6B00" />
              <Text className="block text-sm text-gray-300 ml-2">微信：15632408884</Text>
            </View>
            <Button className="bg-[#FF6B00]" size="sm">
              <Text className="text-white text-xs">复制</Text>
            </Button>
          </View>

          {/* 二维码 */}
          <View className="mt-4 flex flex-col items-center">
            <Image 
              className="w-48 h-48 rounded-lg"
              src="https://coze-coding-project.tos.coze.site/coze_storage_7654044974438416384/trial-booking/wechat-qr_658333fa.jpg?sign=1813937045-60d1fc88c5-0-f71521ca8cfa5514df3d7d572c97c09f5e6d711fbb574fea64bdd44eda0306d6"
              mode="aspectFit"
            />
            <Text className="block text-sm text-gray-400 mt-2">扫码添加工作人员微信</Text>
          </View>
        </View>
      </View>

      {/* 提示信息 */}
      <View className="px-4 mt-4">
        <View className="bg-[#333333] rounded-lg p-4">
          <Text className="block text-sm text-gray-400">
            提交预约后，工作人员将在24小时内联系您，确认试课时间和课程安排。如有疑问，请直接拨打客服电话。
          </Text>
        </View>
      </View>
    </View>
  )
}

export default TrialBookingPage