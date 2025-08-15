import { Document, Schema, model } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

export enum Role {
    USER = 'USER',
    ADMIN = 'ADMIN',
}

interface IAccount {
  type: string
  provider: string
  providerAccountId: string
  refreshToken?: string
  accessToken?: string
  expiresAt?: number
  tokenType?: string
  scope?: string
  idToken?: string
  sessionState?: string
}

export interface IUser extends Document {
  name: string
  email: string
  publicId: string
  password: string
  role: string
  emailVerified?: Date
  image?: string
  createdAt?: Date
  updatedAt?: Date
  accounts?: IAccount[]
}

const AccountSchema = new Schema<IAccount>({
      type: { type: String, required: true },
      provider: { type: String, required: true },
      providerAccountId: { type: String, required: true },
      refreshToken: String,
      accessToken: String,
      expiresAt: Number,
      tokenType: String,
      scope: String,
      idToken: String,
      sessionState: String,
}, { _id: false });

const userSchema = new Schema<IUser>({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    publicId: { type: String, default: uuidv4 },
    password: { type: String, required: true },
    role: { type: String, enum: Role, default: Role.USER },
    emailVerified: Date,
    image: String,
    accounts: [AccountSchema],
}, { timestamps: true });

export const User = model('User', userSchema);