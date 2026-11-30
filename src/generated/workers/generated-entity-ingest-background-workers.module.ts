import { Module } from '@nestjs/common';
import { EntityIngestToolsModule } from '@available-tools/entity-ingest-tools/entity-ingest-tools.module';
import { WorkerQueueInfrastructureModule } from '../../workers/worker-queue-infrastructure.module';

/**
 * Entity-ingest BullMQ processors (codegen):
 * - BuildDependentOpportunityWorker → available-tools/entity-ingest-tools/entity-ingest-worker/build-dependent-opportunity-203.worker.ts
 * - BuildOpportunityWorker → available-tools/entity-ingest-tools/entity-ingest-worker/build-opportunity-202.worker.ts
 * - BuildDependentPathwayStepsWorker → available-tools/entity-ingest-tools/entity-ingest-worker/build-dependent-pathway-steps-201.worker.ts
 * - BuildDependentPathwaysWorker → available-tools/entity-ingest-tools/entity-ingest-worker/build-dependent-pathways-200.worker.ts
 * - ScoreWorkerAssessmentWorker → available-tools/entity-ingest-tools/entity-ingest-worker/score-worker-assessment-199.worker.ts
 * - ScoreAssessmentWorker → available-tools/entity-ingest-tools/entity-ingest-worker/score-assessment-198.worker.ts
 * - BuildPathwayStepsWorker → available-tools/entity-ingest-tools/entity-ingest-worker/build-pathway-steps-197.worker.ts
 * - BuildPathwayWorker → available-tools/entity-ingest-tools/entity-ingest-worker/build-pathway-196.worker.ts
 * - BuildSkillGapWorker → available-tools/entity-ingest-tools/entity-ingest-worker/build-skill-gap-195.worker.ts
 * - BuildSkillPassportWorker → available-tools/entity-ingest-tools/entity-ingest-worker/build-skill-passport-194.worker.ts
 */

@Module({
    imports: [WorkerQueueInfrastructureModule, EntityIngestToolsModule],
    providers: [],
    exports: [EntityIngestToolsModule],
})
export class GeneratedEntityIngestBackgroundWorkersModule {}
