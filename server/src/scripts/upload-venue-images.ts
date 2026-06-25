import { S3Storage } from 'coze-coding-dev-sdk'
import * as fs from 'fs'
import * as path from 'path'

const storage = new S3Storage({
  endpointUrl: process.env.COZE_BUCKET_ENDPOINT_URL,
  accessKey: '',
  secretKey: '',
  bucketName: process.env.COZE_BUCKET_NAME,
  region: 'cn-beijing',
})

async function uploadVenueImages() {
  const imagesDir = path.join(__dirname, '../../../temp-images')
  
  // 上传 venue1.jpg
  const venue1Buffer = fs.readFileSync(path.join(imagesDir, 'venue1.jpg'))
  const venue1Key = await storage.uploadFile({
    fileContent: venue1Buffer,
    fileName: 'venue/venue1.jpg',
    contentType: 'image/jpeg',
  })
  console.log('venue1.jpg uploaded, key:', venue1Key)
  
  // 上传 venue2.jpg
  const venue2Buffer = fs.readFileSync(path.join(imagesDir, 'venue2.jpg'))
  const venue2Key = await storage.uploadFile({
    fileContent: venue2Buffer,
    fileName: 'venue/venue2.jpg',
    contentType: 'image/jpeg',
  })
  console.log('venue2.jpg uploaded, key:', venue2Key)
  
  // 生成签名 URL（30天有效期）
  const venue1Url = await storage.generatePresignedUrl({
    key: venue1Key,
    expireTime: 2592000, // 30天
  })
  console.log('venue1 URL:', venue1Url)
  
  const venue2Url = await storage.generatePresignedUrl({
    key: venue2Key,
    expireTime: 2592000, // 30天
  })
  console.log('venue2 URL:', venue2Url)
  
  // 输出配置信息
  console.log('\n=== 请将以下 URL 添加到前端轮播图配置 ===')
  console.log('venue1Url:', venue1Url)
  console.log('venue2Url:', venue2Url)
}

uploadVenueImages().catch(console.error)