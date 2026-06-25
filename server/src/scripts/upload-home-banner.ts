import { S3Storage } from 'coze-coding-dev-sdk'
import * as fs from 'fs'

const storage = new S3Storage({
  endpointUrl: process.env.COZE_BUCKET_ENDPOINT_URL,
  accessKey: '',
  secretKey: '',
  bucketName: process.env.COZE_BUCKET_NAME,
  region: 'cn-beijing',
})

async function uploadImages() {
  const images = [
    { localPath: '/workspace/projects/assets/296ea9cee30eab0f3b06fc9b5c28b9fc.jpg', fileName: 'banner-home/banner-1.jpg' },
    { localPath: '/workspace/projects/assets/40fe5fb5c551f4ba106a4b762c97a2ac.jpg', fileName: 'banner-home/banner-2.jpg' },
    { localPath: '/workspace/projects/assets/3e6e02014994847f5519b020217a0cdc.jpg', fileName: 'banner-home/banner-3.jpg' }
  ]
  
  console.log('=== 开始上传首页轮播图 ===')
  
  for (const img of images) {
    try {
      const fileBuffer = fs.readFileSync(img.localPath)
      const key = await storage.uploadFile({
        fileContent: fileBuffer,
        fileName: img.fileName,
        contentType: 'image/jpeg'
      })
      console.log(`上传成功: ${img.fileName} -> key: ${key}`)
      
      // 生成签名 URL（30天有效期）
      const url = await storage.generatePresignedUrl({
        key: key,
        expireTime: 2592000
      })
      console.log(`完整URL: ${url}`)
    } catch (error) {
      console.error(`上传失败: ${img.localPath}`, error)
    }
  }
  
  console.log('\n=== 上传完成 ===')
}

uploadImages().catch(console.error)