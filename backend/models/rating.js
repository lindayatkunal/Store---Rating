import { Model } from "sequelize";

export default (sequelize, DataTypes) => {
  class Rating extends Model {
   static associate(models) {
  Rating.belongsTo(models.Store, { foreignKey: "storeId" });
  Rating.belongsTo(models.User, { foreignKey: "userId" });
}
  }

  Rating.init(
    {
      userId: DataTypes.INTEGER,
      storeId: DataTypes.INTEGER,
      rating: DataTypes.INTEGER,
    },
    {
      sequelize,
      modelName: "Rating",
    }
  );

  return Rating;
};