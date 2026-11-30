import { BuildOneWorkerPathwayController } from '@available-tools/api-generate-tools/api-generate-api/build-one-worker-pathway-207.api';
import { ChooseDependentPathwayController } from '@available-tools/api-generate-tools/api-generate-api/choose-dependent-pathway-210.api';
import { FinaliseDependentPathwayController } from '@available-tools/api-generate-tools/api-generate-api/finalise-dependent-pathway-213.api';
import { FinaliseWorkerPathwayController } from '@available-tools/api-generate-tools/api-generate-api/finalise-worker-pathway-212.api';
import { FindWorkerByPhoneController } from '@available-tools/api-generate-tools/api-generate-api/find-worker-by-phone-205.api';
import { ListWorkerNsqfRolesController } from '@available-tools/api-generate-tools/api-generate-api/list-worker-nsqf-roles-204.api';
import { ReadCounsellorCaseloadController } from '@available-tools/api-generate-tools/api-generate-api/read-counsellor-caseload-211.api';
import { ReadWorkerCareerController } from '@available-tools/api-generate-tools/api-generate-api/read-worker-career-208.api';
import { SaveDependentAssessmentController } from '@available-tools/api-generate-tools/api-generate-api/save-dependent-assessment-209.api';
import { SaveWorkerAssessmentScoreController } from '@available-tools/api-generate-tools/api-generate-api/save-worker-assessment-score-206.api';
import { BuildOneWorkerPathwayService } from '@available-tools/api-generate-tools/api-generate-api/build-one-worker-pathway-207.api';
import { ChooseDependentPathwayService } from '@available-tools/api-generate-tools/api-generate-api/choose-dependent-pathway-210.api';
import { FinaliseDependentPathwayService } from '@available-tools/api-generate-tools/api-generate-api/finalise-dependent-pathway-213.api';
import { FinaliseWorkerPathwayService } from '@available-tools/api-generate-tools/api-generate-api/finalise-worker-pathway-212.api';
import { FindWorkerByPhoneService } from '@available-tools/api-generate-tools/api-generate-api/find-worker-by-phone-205.api';
import { ListWorkerNsqfRolesService } from '@available-tools/api-generate-tools/api-generate-api/list-worker-nsqf-roles-204.api';
import { ReadCounsellorCaseloadService } from '@available-tools/api-generate-tools/api-generate-api/read-counsellor-caseload-211.api';
import { ReadWorkerCareerService } from '@available-tools/api-generate-tools/api-generate-api/read-worker-career-208.api';
import { SaveDependentAssessmentService } from '@available-tools/api-generate-tools/api-generate-api/save-dependent-assessment-209.api';
import { SaveWorkerAssessmentScoreService } from '@available-tools/api-generate-tools/api-generate-api/save-worker-assessment-score-206.api';

export const apiGenerateApiControllers = [
    BuildOneWorkerPathwayController,
    ChooseDependentPathwayController,
    FinaliseDependentPathwayController,
    FinaliseWorkerPathwayController,
    FindWorkerByPhoneController,
    ListWorkerNsqfRolesController,
    ReadCounsellorCaseloadController,
    ReadWorkerCareerController,
    SaveDependentAssessmentController,
    SaveWorkerAssessmentScoreController,
];

export const apiGenerateApiServices = [
    BuildOneWorkerPathwayService,
    ChooseDependentPathwayService,
    FinaliseDependentPathwayService,
    FinaliseWorkerPathwayService,
    FindWorkerByPhoneService,
    ListWorkerNsqfRolesService,
    ReadCounsellorCaseloadService,
    ReadWorkerCareerService,
    SaveDependentAssessmentService,
    SaveWorkerAssessmentScoreService,
];
