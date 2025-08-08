import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';

export interface withdrawsPaypalAttributes {
  id: number;
  member_id: number;
  email: string;
  currency_id: string;
  amount: number;
  fee: number;
  aasm_state: string;
  type: string;
  note?: string;
  error?: object;
  created_at: Date;
  updated_at: Date;
  completed_at?: Date;
}

export type withdrawsPaypalPk = "id";
export type withdrawsPaypalId = withdrawsPaypal[withdrawsPaypalPk];
export type withdrawsPaypalOptionalAttributes = "id" | "note" | "error" | "completed_at";
export type withdrawsPaypalCreationAttributes = Optional<withdrawsPaypalAttributes, withdrawsPaypalOptionalAttributes>;

export class withdrawsPaypal extends Model<withdrawsPaypalAttributes, withdrawsPaypalCreationAttributes> implements withdrawsPaypalAttributes {
  id!: number;
  member_id!: number;
  email!: string;
  currency_id!: string;
  amount!: number;
  fee!: number;
  aasm_state!: string;
  type!: string;
  note?: string;
  error?: object;
  created_at!: Date;
  updated_at!: Date;
  completed_at?: Date;


  static initModel(sequelize: Sequelize.Sequelize): typeof withdrawsPaypal {
    return withdrawsPaypal.init({
      id: {
        autoIncrement: true,
        type: DataTypes.BIGINT,
        allowNull: false,
        primaryKey: true
      },
      member_id: {
        type: DataTypes.BIGINT,
        allowNull: false
      },
      email: {
        type: DataTypes.STRING(255),
        allowNull: false
      },
      currency_id: {
        type: DataTypes.STRING(50),
        allowNull: false
      },
      amount: {
        type: DataTypes.DECIMAL(34, 18),
        allowNull: false
      },
      fee: {
        type: DataTypes.DECIMAL(34, 18),
        allowNull: false
      },
      aasm_state: {
        type: DataTypes.STRING(30),
        allowNull: false
      },
      type: {
        type: DataTypes.STRING(30),
        allowNull: false
      },
      note: {
        type: DataTypes.STRING(256),
        allowNull: true
      },
      error: {
        type: DataTypes.JSON,
        allowNull: true
      },
      created_at: {
        type: DataTypes.DATE(3),
        allowNull: false
      },
      updated_at: {
        type: DataTypes.DATE(3),
        allowNull: false
      },
      completed_at: {
        type: DataTypes.DATE(3),
        allowNull: true
      }
    }, {
      sequelize,
      tableName: 'withdraws',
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
      ]
    });
  }
}
