import { Injectable } from '@nestjs/common';
import type { AuditPort, AuditEvent } from '../ports/audit.port';

@Injectable()
export class NullAuditAdapter implements AuditPort {
  async log(_event: AuditEvent): Promise<void> {
    // No-op: future-ready placeholder for Epic 6 Audit trail
  }
}
