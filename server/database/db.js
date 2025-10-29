import mongoose from 'mongoose';

const DBConnection = async () => {
  const MONGODB_URI = 'mongodb://localhost:27017/fileSharingDB'; 
  try {
    await mongoose.connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('✅ Local MongoDB connected successfully');
  } catch (error) {
    console.error('❌ Error while connecting with database:', error.message);
  }
};

export default DBConnection;