import './CakeGallery.scss'
import { useEffect, useState } from 'react';
import Layout from '../../components/Layout/Layout'
import { errorLog } from '../../services/clients';
import { s3, getdParams } from "../../services/apiConfig"



interface CakePictures {
  Key: string;
}

export default function CakeGallery() {
  const [cakePics, setCakePics] = useState<CakePictures[]>([])

  useEffect(() => {
    async function listObject() {
      try {
        const listParams = getdParams('cakes')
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
            <img src={`${import.meta.env.VITE_WS_PREFIX}/${pic.Key}`} alt='cakes' className='img-pics' key={pic.Key} />
          ))}
        </div>
      </div>
    </Layout>
  )
}
