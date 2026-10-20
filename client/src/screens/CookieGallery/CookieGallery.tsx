import './CookieGallery.css'
import Layout from '../../components/Layout/Layout'
import { useEffect, useState } from 'react';
import { errorLog } from '../../services/apiConfig'
import AWS from 'aws-sdk'

const s3 = new AWS.S3({
  accessKeyId: import.meta.env.VITE_AWS_ACCESS_KEY_ID || '',
  secretAccessKey: import.meta.env.VITE_AWS_SECRET_ACCESS_KEY || '',
  region: import.meta.env.VITE_AWS_REGION || ''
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
          Bucket: import.meta.env.VITE_BUCKET_NAME || '',
          Prefix: import.meta.env.VITE_COOKIES_PREFIX || '',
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
            <img src={`${import.meta.env.VITE_WS_PREFIX}/${pic.Key}`} alt='cookies' className='img-pics' key={pic.Key} />
          ))}
        </div>
      </div>
    </Layout>
  )
}
