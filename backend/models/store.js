import { Model } from "sequelize";

export default (sequelize, DataTypes) => {
  class Store extends Model {
    static associate(models) {
  Store.hasMany(models.Rating, { foreignKey: "storeId" });
}
  }

  Store.init(
    {
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      address: DataTypes.STRING,
      ownerId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "Store",
    }
  );

  return Store;
};