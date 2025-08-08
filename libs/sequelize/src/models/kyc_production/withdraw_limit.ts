import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';

export interface withdraw_limitAttributes {
  id: number;
  level: number;
  limit: number;
}

export type withdraw_limitPk = "id";
export type withdraw_limitId = withdraw_limit[withdraw_limitPk];
export type withdraw_limitOptionalAttributes = "id";
export type withdraw_limitCreationAttributes = Optional<withdraw_limitAttributes, withdraw_limitOptionalAttributes>;

export class withdraw_limit extends Model<withdraw_limitAttributes, withdraw_limitCreationAttributes> implements withdraw_limitAttributes {
  id!: number;
  level!: number;
  limit!: number;


  static initModel(sequelize: Sequelize.Sequelize): typeof withdraw_limit {
    return withdraw_limit.init({
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    level: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    limit: {
      type: DataTypes.DECIMAL(32,15),
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'withdraw_limit',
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
