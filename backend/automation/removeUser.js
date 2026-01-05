import cron from 'node-cron';
import User from '../model/user.schema.js';

// Run every 15 minutes 
cron.schedule('*/30 * * * *', async () => {
  const now = new Date();

  try {
    const result = await User.deleteMany({
      isVerified: false,
      emailVerificationExpiry: { $lt: now }
    });

    if (result.deletedCount > 0) {
      console.log(`Deleted ${result.deletedCount} unverified users.`);
    }
  } catch (err) {
    console.error('Error cleaning up unverified users:', err);
  }
});
