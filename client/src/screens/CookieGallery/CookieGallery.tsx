import './CookieGallery.scss'
import Layout from '../../components/Layout/Layout'
import { useEffect, useState } from 'react';
import { errorLog } from '../../services/clients'
import { s3, getdParams } from "../../services/apiConfig"

interface CookiePictures {
  Key: string;
}

export default function CookieGallery() {
  const [cookiePics, setCookiePics] = useState<CookiePictures[]>([])

  useEffect(() => {

    async function listObject() {
      try {
        const listParams = getdParams('cookies')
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
