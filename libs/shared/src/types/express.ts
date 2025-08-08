/* eslint-disable @typescript-eslint/no-explicit-any */
import * as express from 'express';

interface Label {
  key: string;
  value: string;
  scope: string;
  created_at: string;
  updated_at: string;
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

export interface RequestCustom extends express.Request {
  session: Session;
}
declare global {
  namespace Express {
    interface Request {
      session: Session;
    }
    interface RequestCustom extends Request {}
  }
}
