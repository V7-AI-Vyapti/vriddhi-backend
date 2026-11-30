import { Module } from '@nestjs/common';
import { FileIngestToolsModule } from '@available-tools/file-ingest-tools/file-ingest-tools.module';
import { WorkerQueueInfrastructureModule } from '../../workers/worker-queue-infrastructure.module';

/**
 * File-ingest BullMQ processors (codegen):
 * - ImportWorkerAssessmentsWorker → available-tools/file-ingest-tools/file-ingest-worker/import-worker-assessments-193.worker.ts
 * - ImportAssessmentsWorker → available-tools/file-ingest-tools/file-ingest-worker/import-assessments-192.worker.ts
 * - ImportCareerGoalsWorker → available-tools/file-ingest-tools/file-ingest-worker/import-career-goals-191.worker.ts
 * - ImportDependentsWorker → available-tools/file-ingest-tools/file-ingest-worker/import-dependents-190.worker.ts
 * - ImportExperiencesWorker → available-tools/file-ingest-tools/file-ingest-worker/import-experiences-189.worker.ts
 * - ImportQualificationsWorker → available-tools/file-ingest-tools/file-ingest-worker/import-qualifications-188.worker.ts
 * - ImportWorkersWorker → available-tools/file-ingest-tools/file-ingest-worker/import-workers-187.worker.ts
 * - ImportCounsellorsWorker → available-tools/file-ingest-tools/file-ingest-worker/import-counsellors-186.worker.ts
 * - ImportNsqfQualificationsWorker → available-tools/file-ingest-tools/file-ingest-worker/import-nsqf-qualifications-185.worker.ts
 * - ImportSkillsWorker → available-tools/file-ingest-tools/file-ingest-worker/import-skills-184.worker.ts
 */

@Module({
    imports: [WorkerQueueInfrastructureModule, FileIngestToolsModule],
    providers: [],
    exports: [FileIngestToolsModule],
})
export class GeneratedFileIngestBackgroundWorkersModule {}
