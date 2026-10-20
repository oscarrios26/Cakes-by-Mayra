import "./Home.css"
import Layout from "../../components/Layout/Layout"
import { useEffect, useState } from 'react';
import { errorLog } from '../../services/apiConfig'
import AWS from 'aws-sdk'

const s3 = new AWS.S3({
  accessKeyId: import.meta.env.VITE_AWS_ACCESS_KEY_ID || '',
  secretAccessKey: import.meta.env.VITE_AWS_SECRET_ACCESS_KEY || '',
  region: import.meta.env.VITE_AWS_REGION || ''
});

interface Picture {
  Key: string;
}

export default function Home() {
  const [pictures, setPictures] = useState<Picture[]>([])

  useEffect(() => {
    async function listObject() {
      try {
        const listParams = {
          Bucket: import.meta.env.VITE_BUCKET_NAME || '',
          Prefix: import.meta.env.VITE_PREFIX || '',
        }
        const listedObjects = await s3.listObjectsV2(listParams).promise()
        if (listedObjects && listedObjects.Contents) {
          const formattedPictures: Picture[] = listedObjects.Contents
            .filter(item => item.Key !== listParams.Prefix)
            .map(item => ({ Key: item.Key! }))
          setPictures(formattedPictures)
        }
      } catch (error: unknown) {
        await errorLog({ error_message: `An error occurred listObject Home.tsx: ${error instanceof Error ? error.message : 'Unknown error'}` });
      }
    }
    listObject()
  }, [])

  return (
    <Layout>
      <div className="home-container">
        <img src={`${import.meta.env.VITE_LOGO}`} className="logo" alt="logo" />
        <span className="greetings-span">
          Thanks for visiting Cakes by Mayra, home bakery located in Arlington, TX where you can order custom cookies and cakes.
        </span>
        <hr />
        <div className='home-pics-div'>
          {pictures.map((pic) => (
            <img src={`${import.meta.env.VITE_WS_PREFIX}/${pic.Key}`} alt='cookies' className='img-pics' key={pic.Key} />
          ))}
        </div>
      </div>
    </Layout>
  )
}

