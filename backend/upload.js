const { BlobServiceClient } = require('@azure/storage-blob');
require('dotenv').config();

const AZURE_STORAGE_CONNECTION_STRING = process.env.AZURE_STORAGE_CONNECTION_STRING;
const containerName = 'uploads';

const blobServiceClient = BlobServiceClient.fromConnectionString(AZURE_STORAGE_CONNECTION_STRING);
const containerClient = blobServiceClient.getContainerClient(containerName);

app.post('/upload', async (req, res) => {
  try {
    const blobName = `video-${Date.now()}.mp4`;
    const blockBlobClient = containerClient.getBlockBlobClient(blobName);

    const buffer = req.body; // Get file data from req (e.g. if using multer or raw)
    await blockBlobClient.upload(buffer, buffer.length);

    const blobUrl = blockBlobClient.url;
    res.status(200).send({ message: 'Uploaded!', url: blobUrl });
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
});
