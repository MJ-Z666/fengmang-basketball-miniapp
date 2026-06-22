import { View, Text, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState } from 'react'
import { Upload } from 'lucide-react-taro'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Network } from '@/network'

const CompetitionRegisterPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    project: '',
    note: ''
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
    if (!formData.phone.trim()) {
      Taro.showToast({ title: '请输入手机号', icon: 'none' })
      return
    }
    if (!formData.project.trim()) {
      Taro.showToast({ title: '请选择参赛项目', icon: 'none' })
      return
    }

    setIsSubmitting(true)

    try {
      // 调用后端接口提交数据
      const res = await Network.request({
        url: '/api/competition-register',
        method: 'POST',
        data: formData
      })

      console.log('比赛报名响应:', res.data)

      // 保存到本地存储
      const registrations = Taro.getStorageSync('competitionRegistrations') || []
      registrations.push({
        ...formData,
        id: Date.now(),
        status: 'pending',
        createTime: new Date().toISOString()
      })
      Taro.setStorageSync('competitionRegistrations', registrations)

      Taro.showToast({ title: '报名成功，请等待工作人员确认', icon: 'success', duration: 2000 })
      
      // 清空表单
      setFormData({ name: '', phone: '', project: '', note: '' })

      // 返回上一页
      setTimeout(() => {
        Taro.navigateBack()
      }, 2000)
    } catch (error) {
      console.error('报名失败', error)
      Taro.showToast({ title: '报名失败，请稍后重试', icon: 'none' })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChooseImage = async () => {
    try {
      const res = await Taro.chooseImage({
        count: 1,
        sizeType: ['compressed'],
        sourceType: ['album', 'camera']
      })
      
      // 上传付款截图
      await Network.uploadFile({
        url: '/api/upload-payment-proof',
        filePath: res.tempFilePaths[0],
        name: 'file'
      })
      
      Taro.showToast({ title: '付款截图已上传', icon: 'success' })
    } catch (error) {
      console.error('上传失败', error)
      Taro.showToast({ title: '上传失败', icon: 'none' })
    }
  }

  const projectOptions = ['锋芒杯个人赛', '锋芒杯团队赛', '暑期训练营', '青少年联赛']

  return (
    <View className="min-h-screen bg-[#1A1A1A] pb-20">
      {/* 页面标题 */}
      <View className="px-4 pt-4 pb-2">
        <Text className="block text-xl font-bold text-[#FF6B00]">比赛报名</Text>
        <Text className="block text-sm text-gray-400 mt-1">填写报名信息，完成付款后等待工作人员确认</Text>
      </View>

      {/* 表单区域 */}
      <View className="px-4 mt-4">
        <View className="bg-[#333333] rounded-lg p-4">
          {/* 姓名 */}
          <View className="mb-4">
            <Label className="text-white mb-2 block">姓名</Label>
            <View className="bg-[#1A1A1A] rounded-lg px-4 py-3">
              <Input
                className="w-full bg-transparent text-white"
                placeholder="请输入您的姓名"
                value={formData.name}
                onInput={(e) => handleInputChange('name', e.detail.value)}
              />
            </View>
          </View>

          {/* 手机号 */}
          <View className="mb-4">
            <Label className="text-white mb-2 block">手机号</Label>
            <View className="bg-[#1A1A1A] rounded-lg px-4 py-3">
              <Input
                className="w-full bg-transparent text-white"
                placeholder="请输入手机号"
                type="number"
                value={formData.phone}
                onInput={(e) => handleInputChange('phone', e.detail.value)}
              />
            </View>
          </View>

          {/* 参赛项目 */}
          <View className="mb-4">
            <Label className="text-white mb-2 block">参赛项目</Label>
            <View className="flex flex-row gap-2 flex-wrap">
              {projectOptions.map((option) => (
                <Badge 
                  key={option}
                  className={formData.project === option ? 'bg-[#FF6B00]' : 'bg-[#1A1A1A]'}
                  onClick={() => handleInputChange('project', option)}
                >
                  <Text className="text-sm">{option}</Text>
                </Badge>
              ))}
            </View>
          </View>

          {/* 备注 */}
          <View className="mb-4">
            <Label className="text-white mb-2 block">备注（选填）</Label>
            <View className="bg-[#1A1A1A] rounded-lg p-3">
              <Textarea
                style={{ width: '100%', minHeight: '80px', backgroundColor: 'transparent', color: '#fff' }}
                placeholder="请输入其他备注信息..."
                value={formData.note}
                onInput={(e) => handleInputChange('note', e.detail.value)}
              />
            </View>
          </View>

          {/* 提交按钮 */}
          <Button 
            className="w-full bg-[#FF6B00] mt-4" 
            disabled={isSubmitting}
            onClick={handleSubmit}
          >
            <Text className="text-white">{isSubmitting ? '提交中...' : '提交报名'}</Text>
          </Button>
        </View>
      </View>

      {/* 付款信息 */}
      <View className="px-4 mt-4">
        <View className="bg-[#333333] rounded-lg p-4">
          <Text className="block text-lg font-semibold text-[#FF6B00] mb-3">付款方式</Text>
          <Text className="block text-sm text-gray-400 mb-4">请扫码付款后，上传付款截图作为凭证</Text>
          
          {/* 收款码展示 */}
          <View className="flex flex-row gap-4 justify-center">
            <View className="flex flex-col items-center">
              <Image 
                className="w-32 h-32 rounded-lg"
                src="https://placehold.co/130x130/333333/FF6B00?text=微信收款码"
                mode="aspectFit"
              />
              <Text className="block text-sm text-gray-400 mt-2">微信支付</Text>
            </View>
            <View className="flex flex-col items-center">
              <Image 
                className="w-32 h-32 rounded-lg"
                src="https://placehold.co/130x130/333333/FF6B00?text=支付宝收款码"
                mode="aspectFit"
              />
              <Text className="block text-sm text-gray-400 mt-2">支付宝</Text>
            </View>
          </View>

          {/* 上传付款截图 */}
          <View className="mt-4">
            <Button className="w-full bg-[#1A1A1A] border border-[#FF6B00]" onClick={handleChooseImage}>
              <Upload size={16} color="#FF6B00" className="mr-2" />
              <Text className="text-[#FF6B00]">上传付款截图</Text>
            </Button>
          </View>
        </View>
      </View>

      {/* 提示信息 */}
      <View className="px-4 mt-4">
        <View className="bg-[#333333] rounded-lg p-4">
          <Text className="block text-sm text-gray-400">
            报名成功后，工作人员将在1-3个工作日内确认您的报名信息。如有疑问，请联系客服：15632408884
          </Text>
        </View>
      </View>
    </View>
  )
}

export default CompetitionRegisterPage