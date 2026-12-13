import { nextWarehouseId } from '../domain/ids';
import type {
  ExceptionSeverity,
  ExceptionState,
  OperationalException,
  WarehouseRole,
  WarehouseState,
} from '../domain/types';

/** W07 — Exception Management */
export function classifyException(
  code: string,
  title: string,
  severity: ExceptionSeverity
): Pick<OperationalException, 'code' | 'title' | 'severity' | 'ownerRole'> {
  const ownerRole: WarehouseRole =
    severity === 'critical' || severity === 'high' ? 'problem_solver' : 'team_leader';
  return { code, title, severity, ownerRole };
}

export function openException(
  state: WarehouseState,
  input: {
    code: string;
    title: string;
    severity: ExceptionSeverity;
    relatedTaskId?: string;
    relatedLocationId?: string;
    detail: string;
  }
): OperationalException {
  const cls = classifyException(input.code, input.title, input.severity);
  const now = new Date().toISOString();
  const exc: OperationalException = {
    id: nextWarehouseId('EXC'),
    ...cls,
    state: 'open',
    relatedTaskId: input.relatedTaskId,
    relatedLocationId: input.relatedLocationId,
    createdAt: now,
    updatedAt: now,
    audit: [
      {
        at: now,
        actorRole: state.currentRole,
        action: 'created',
        detail: input.detail,
      },
    ],
  };
  state.exceptions.push(exc);
  state.auditLog.push({
    at: now,
    actorRole: state.currentRole,
    action: 'exception_opened',
    detail: exc.id,
  });
  return exc;
}

export function assignException(
  state: WarehouseState,
  exceptionId: string,
  assigneeId: string
): OperationalException {
  const exc = requireException(state, exceptionId);
  if (exc.state === 'closed') throw new Error('Cannot assign a closed exception');
  const now = new Date().toISOString();
  exc.assigneeId = assigneeId;
  exc.state = 'assigned';
  exc.updatedAt = now;
  exc.audit.push({
    at: now,
    actorRole: state.currentRole,
    action: 'assigned',
    detail: assigneeId,
  });
  return exc;
}

export function resolveException(
  state: WarehouseState,
  exceptionId: string,
  notes: string
): OperationalException {
  const exc = requireException(state, exceptionId);
  if (!['open', 'assigned', 'investigating', 'escalated'].includes(exc.state)) {
    throw new Error(`Cannot resolve exception in state ${exc.state}`);
  }
  const now = new Date().toISOString();
  exc.state = 'resolved';
  exc.resolutionNotes = notes;
  exc.updatedAt = now;
  exc.audit.push({
    at: now,
    actorRole: state.currentRole,
    action: 'resolved',
    detail: notes,
  });
  return exc;
}

export function transitionException(
  state: WarehouseState,
  exceptionId: string,
  next: ExceptionState
): OperationalException {
  const exc = requireException(state, exceptionId);
  const now = new Date().toISOString();
  exc.state = next;
  exc.updatedAt = now;
  exc.audit.push({
    at: now,
    actorRole: state.currentRole,
    action: 'transition',
    detail: next,
  });
  return exc;
}

function requireException(state: WarehouseState, id: string): OperationalException {
  const exc = state.exceptions.find((e) => e.id === id);
  if (!exc) throw new Error(`Unknown exception ${id}`);
  return exc;
}
