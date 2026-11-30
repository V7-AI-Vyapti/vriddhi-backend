import { CustomTypeormEntityBase, CustomTypeormFields } from '@vyapti/core';
export class Dependent extends CustomTypeormEntityBase {
    static tableName = 'dependent';
    dependent_id = CustomTypeormFields.AutoPK({ db_column: 'dependent_id' });
    district = CustomTypeormFields.Text({ db_column: 'district' });
    education = CustomTypeormFields.Text({ db_column: 'education' });
    relationship = CustomTypeormFields.Text({ db_column: 'relationship' });
    gender = CustomTypeormFields.Text({ db_column: 'gender' });
    full_name = CustomTypeormFields.Text({ db_column: 'full_name' });
    age = CustomTypeormFields.Integer({ db_column: 'age' });
    worker_id = CustomTypeormFields.FK({
        model_name: 'worker',
        db_column: 'worker_id',
    });
    deleted_at = CustomTypeormFields.Integer({
        db_column: 'deleted_at',
        null: true,
    });
}
