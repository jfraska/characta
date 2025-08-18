import { User, IUser } from '@/models/user';

/**
 * Create a new user
 */
const createUser = async (data: Partial<IUser>): Promise<IUser> => {
    const user = new User(data);
    return await user.save();
};

/**
 * Get user by email
 */
const getUserByEmail = async (email: string): Promise<IUser | null> => {
  return await User.findOne({ email });
};

/**
 * Get user by publicId
 */
const getUserByPublicId = async (publicId: string): Promise<IUser | null> => {
  return await User.findOne({ publicId });
};

export default {
  createUser,
  getUserByEmail,
  getUserByPublicId
}