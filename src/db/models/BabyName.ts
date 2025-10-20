import { DataTypes } from "sequelize";
import { sequelize } from "../index.ts";
export const BabyName = sequelize.define('BabyName', {
    name:{type: DataTypes.STRING, allowNull: false},
    sex:{type: DataTypes.STRING, allowNull: false},
});