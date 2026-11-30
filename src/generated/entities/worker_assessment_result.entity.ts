import { CustomTypeormEntityBase, CustomTypeormFields } from '@vyapti/core';
export class WorkerAssessmentResult extends CustomTypeormEntityBase {
    static tableName = 'worker_assessment_result';
    worker_assessment_result_id = CustomTypeormFields.AutoPK({
        db_column: 'worker_assessment_result_id',
    });
    recommended_pathway = CustomTypeormFields.Text({
        db_column: 'recommended_pathway',
    });
    enterprise = CustomTypeormFields.Integer({ db_column: 'enterprise' });
    analytical = CustomTypeormFields.Integer({ db_column: 'analytical' });
    creative = CustomTypeormFields.Integer({ db_column: 'creative' });
    worker_id = CustomTypeormFields.FK({
        model_name: 'worker',
        db_column: 'worker_id',
    });
    worker_assessment_id = CustomTypeormFields.FK({
        model_name: 'worker_assessment',
        db_column: 'worker_assessment_id',
    });
}
