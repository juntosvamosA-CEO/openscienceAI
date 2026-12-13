/**
 * Domain command façade for the enterprise operations laboratory.
 */
export {
  setRole,
  setTenant,
  setIdentity,
  requestApproval,
  decideApproval,
  revokeApproval,
  consumeApprovalForOperation,
} from './governance';
export { invokeTool } from './toolGateway';
export {
  enqueueInteraction,
  assignInteraction,
  startInteraction,
  completeInteraction,
  abandonInteraction,
  transferInteraction,
  escalateInteraction,
} from './contactCenter';
export { createTicket, classifyTicket, updateTicketStatus } from './ticketing';
export { searchKnowledge, addKnowledgeFeedback, attemptToolFromRetrievedKnowledge } from './knowledge';
export { assessInteraction } from './qaIntelligence';
export { buildRcaReport, validateRca } from './rca';
export { attemptItsmSync, retryDeadLetter } from './integrationCenter';
export { runEvaluationSuite } from './evaluationLab';
export {
  runKnowledgeAgent,
  runTicketTriageAgent,
  runQaAgent,
  runSlaRiskAgent,
  runReportingAgent,
  runRcaAgent,
  runComplianceAgent,
  runIntegrationAgent,
} from './agents/catalog';
