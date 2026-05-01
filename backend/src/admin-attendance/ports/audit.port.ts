export interface AuditEvent {
  adminId: string;
  sessionId: string;
  changes: {
    checkinTime?: { from: string; to: string };
    checkoutTime?: { from: string; to: string };
  };
  timestamp: string;
}

export interface AuditPort {
  log(event: AuditEvent): Promise<void>;
}

export const AUDIT_PORT = 'AUDIT_PORT';
