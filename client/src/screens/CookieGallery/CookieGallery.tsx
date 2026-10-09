import './CookieGallery.css'
import Layout from '../../components/Layout/Layout'
import { useEffect, useState } from 'react';
import { errorLog } from '../../services/apiConfig'
import AWS from 'aws-sdk'

const s3 = new AWS.S3({
  accessKeyId: process.env.REACT_APP_ACCESS_KEY_ID || '',
  secretAccessKey: process.env.REACT_APP_SECRET_ACCESS_KEY || '',
  region: process.env.REACT_APP_REGION || ''
});

interface CookiePictures {
  Key: string;
}

export default function CookieGallery() {
  const [cookiePics, setCookiePics] = useState<CookiePictures[]>([])

  useEffect(() => {

    async function listObject() {
      try {
        const listParams = {
          Bucket: process.env.REACT_APP_BUCKET_NAME || '',
          Prefix: process.env.REACT_APP_COOKIES_PREFIX || '',
        }
        const listedObjects = await s3.listObjectsV2(listParams).promise()
        if (listedObjects && listedObjects.Contents) {
          const formattedCookiePics: CookiePictures[] = listedObjects.Contents
            .filter(item => item.Key !== listParams.Prefix)
            .map(item => ({ Key: item.Key! }))
          setCookiePics(formattedCookiePics)
        }
      } catch (error: unknown) {
        await errorLog({ error_message: `An error occurred listObject CookieGallery.tsx: ${error instanceof Error ? error.message : 'Unknown error'}` });
      }
    }
    listObject()
  }, [])

  return (
    <Layout>
      <div className='img-container'>
        <span className='gallery-span'>Cookie Gallery</span>
        <div className='img-flex-container'>
          {cookiePics.map((pic) => (
            <img src={`${process.env.REACT_APP_WS_PREFIX}/${pic.Key}`} alt='cookies' className='img-pics' key={pic.Key} />
          ))}
        </div>
      </div>
    </Layout>
  )
}
