import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';

export interface usersAttributes {
  id: number;
  uid: string;
  username?: string;
  email: string;
  password_digest: string;
  role: string;
  data?: string;
  level: number;
  otp?: number;
  state: string;
  referral_id?: number;
  created_at: Date;
  updated_at: Date;
}

export type usersPk = "id";
export type usersId = users[usersPk];
export type usersOptionalAttributes = "id" | "username" | "role" | "data" | "level" | "otp" | "state" | "referral_id";
export type usersCreationAttributes = Optional<usersAttributes, usersOptionalAttributes>;

export class users extends Model<usersAttributes, usersCreationAttributes> implements usersAttributes {
  id!: number;
  uid!: string;
  username?: string;
  email!: string;
  password_digest!: string;
  role!: string;
  data?: string;
  level!: number;
  otp?: number;
  state!: string;
  referral_id?: number;
  created_at!: Date;
  updated_at!: Date;


  static initModel(sequelize: Sequelize.Sequelize): typeof users {
    return users.init({
    id: {
      autoIncrement: true,
      type: DataTypes.BIGINT,
      allowNull: false,
      primaryKey: true
    },
    uid: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: "index_users_on_uid"
    },
    username: {
      type: DataTypes.STRING(255),
      allowNull: true,
      unique: "index_users_on_username"
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: "index_users_on_email"
    },
    password_digest: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    role: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: "member"
    },
    data: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    level: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0
    },
    otp: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: 0
    },
    state: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: "pending"
    },
    referral_id: {
      type: DataTypes.BIGINT,
      allowNull: true
    },
    created_at: {
      type: DataTypes.DATE,
      allowNull: false
    },
    updated_at: {
      type: DataTypes.DATE,
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'users',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "id" },
        ]
      },
      {
        name: "index_users_on_uid",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "uid" },
        ]
      },
      {
        name: "index_users_on_email",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "index_users_on_username",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "username" },
        ]
      },
    ]
  });
  }
}
