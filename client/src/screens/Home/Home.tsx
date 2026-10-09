import "./Home.css"
import Layout from "../../components/Layout/Layout"
import { useEffect, useState } from 'react';
import { errorLog } from '../../services/apiConfig'
import AWS from 'aws-sdk'

const s3 = new AWS.S3({
  accessKeyId: process.env.REACT_APP_ACCESS_KEY_ID || '',
  secretAccessKey: process.env.REACT_APP_SECRET_ACCESS_KEY || '',
  region: process.env.REACT_APP_REGION || ''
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
          Bucket: process.env.REACT_APP_BUCKET_NAME || '',
          Prefix: process.env.REACT_APP_PREFIX || '',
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
        <img src={`${process.env.REACT_APP_LOGO}`} className="logo" alt="logo" />
        <span className="greetings-span">
          Thanks for visiting Cakes by Mayra, home bakery located in Arlington, TX where you can order custom cookies and cakes.
        </span>
        <hr />
        <div className='home-pics-div'>
          {pictures.map((pic) => (
            <img src={`${process.env.REACT_APP_WS_PREFIX}/${pic.Key}`} alt='cookies' className='img-pics' key={pic.Key} />
          ))}
        </div>
      </div>
    </Layout>
  )
}

