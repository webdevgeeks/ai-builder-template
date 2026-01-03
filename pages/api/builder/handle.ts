// pages/api/builder/handle.ts
import { handleEditor } from 'destack/build/server'

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '10mb', // Increases limit for large image uploads/JSON
    },
  },
}

export default async function handler(req, res) {
  // This function handles saving/loading JSON data to your local filesystem
  return await handleEditor(req, res)
}
