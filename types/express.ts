/* eslint-disable @typescript-eslint/no-explicit-any */
import * as express from 'express';

interface Label {
  key: string;
  value: string;
  scope: string;
  created_at: string;
  updated_at: string;
}
export interface RequestKYCBody {
  nationality: string;
  residential_address: string;
  fullname: string;
  postal_code: number;
  city: string;
  country: string;
  document: string;
  user_photo: string;
  photo_document: string;
  date_of_birth: string;
  document_number: string;
}
interface Session {
  email: string;
  uid: string;
  role: string;
  level: number;
  otp: boolean;
  state: string;
  referral_uid?: any;
  csrf_token: string;
  data: string;
  created_at: string;
  updated_at: string;
  labels: Label[];
  phones: any[];
  profiles: any[];
  data_storages: any[];
}
declare global {
  namespace Express {
    interface Request {
      session: Session;
    }
    interface RequestCustom extends Request {}
  }
}
export interface RequestCustom extends express.Request {
  session: Session;
}
