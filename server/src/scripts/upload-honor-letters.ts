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

async function uploadHonorLetters() {
  // 上传体育局贺信
  const sportsBureauPath = path.join(__dirname, '../../../temp-images/sports-bureau-letter.jpg')
  const sportsBureauBuffer = fs.readFileSync(sportsBureauPath)
  
  const sportsBureauKey = await storage.uploadFile({
    fileContent: sportsBureauBuffer,
    fileName: 'honors/sports-bureau-letter.jpg',
    contentType: 'image/jpeg',
  })
  console.log('Sports bureau letter uploaded, key:', sportsBureauKey)
  
  const sportsBureauUrl = await storage.generatePresignedUrl({
    key: sportsBureauKey,
    expireTime: 2592000, // 30天
  })
  console.log('Sports bureau letter URL:', sportsBureauUrl)
  
  // 上传承德市篮协贺信
  const basketballAssocPath = path.join(__dirname, '../../../temp-images/basketball-assoc-letter.jpg')
  const basketballAssocBuffer = fs.readFileSync(basketballAssocPath)
  
  const basketballAssocKey = await storage.uploadFile({
    fileContent: basketballAssocBuffer,
    fileName: 'honors/basketball-assoc-letter.jpg',
    contentType: 'image/jpeg',
  })
  console.log('Basketball assoc letter uploaded, key:', basketballAssocKey)
  
  const basketballAssocUrl = await storage.generatePresignedUrl({
    key: basketballAssocKey,
    expireTime: 2592000, // 30天
  })
  console.log('Basketball assoc letter URL:', basketballAssocUrl)
}

uploadHonorLetters()
