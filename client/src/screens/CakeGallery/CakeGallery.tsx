import AWS from 'aws-sdk'
import './CakeGallery.css'
import { useEffect, useState } from 'react';
import Layout from '../../components/Layout/Layout'
import { errorLog } from '../../services/apiConfig';

const s3 = new AWS.S3({
  accessKeyId: process.env.REACT_APP_ACCESS_KEY_ID || '',
  secretAccessKey: process.env.REACT_APP_SECRET_ACCESS_KEY || '',
  region: process.env.REACT_APP_REGION || ''
});

interface CakePictures {
  Key: string;
}

export default function CakeGallery() {
  const [cakePics, setCakePics] = useState<CakePictures[]>([])

  useEffect(() => {
    async function listObject() {
      try {
        const listParams = {
          Bucket: process.env.REACT_APP_BUCKET_NAME || '',
          Prefix: process.env.REACT_APP_CAKES_PREFIX || '',
        }
        const listedObjects = await s3.listObjectsV2(listParams).promise()
        if (listedObjects && listedObjects.Contents) {
          const formattedCakePics: CakePictures[] = listedObjects.Contents
            .filter(item => item.Key !== listParams.Prefix)
            .map(item => ({ Key: item.Key! }))
          setCakePics(formattedCakePics)
        }
      } catch (error: unknown) {
        await errorLog({ error_message: `An error occurred listObject CakeGallery.tsx: ${error instanceof Error ? error.message : 'Unknown error'}` });
      }
    }
    listObject()

  }, [])

  return (
    <Layout>
      <div className='img-container'>
        <span className='gallery-span'>Cake Gallery</span>
        <div className='img-flex-container'>
          {cakePics.map((pic) => (
            <img src={`${process.env.REACT_APP_WS_PREFIX}/${pic.Key}`} alt='cakes' className='img-pics' key={pic.Key} />
          ))}
        </div>
      </div>
    </Layout>
  )
}
