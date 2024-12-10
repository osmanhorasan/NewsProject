export default interface IBase {
    id?: number;  // Optional for creation
    created_at?: Date;  // Optional, managed by Sequelize
    updated_at?: Date;  // Optional, managed by Sequelize
}