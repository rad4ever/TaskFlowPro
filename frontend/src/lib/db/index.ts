import Dexie, { Table } from 'dexie';

// Offline database schema for IndexedDB
export interface OfflineRequest {
  id?: number;
  serverId?: number; // ID from server after sync
  title: string;
  description: string;
  typeId: number;
  priorityId: number;
  status: string;
  assignedTo?: number;
  createdBy: number;
  companyId: number;
  divisionId?: number;
  createdAt: Date;
  updatedAt: Date;
  syncStatus: 'pending' | 'synced' | 'error';
  syncError?: string;
}

export interface OfflineComment {
  id?: number;
  serverId?: number;
  requestId: number;
  content: string;
  createdBy: number;
  createdAt: Date;
  syncStatus: 'pending' | 'synced' | 'error';
}

export interface OfflineAttachment {
  id?: number;
  serverId?: number;
  requestId: number;
  fileName: string;
  fileSize: number;
  mimeType: string;
  localUrl: string; // Blob URL or File object reference
  uploadedBy: number;
  createdAt: Date;
  syncStatus: 'pending' | 'synced' | 'error';
}

export interface SyncQueue {
  id?: number;
  type: 'request' | 'comment' | 'attachment' | 'update' | 'delete';
  action: 'create' | 'update' | 'delete';
  entityType: string;
  entityId: number;
  data: any;
  attempts: number;
  maxAttempts: number;
  lastAttempt?: Date;
  error?: string;
  createdAt: Date;
}

export class TaskFlowDB extends Dexie {
  requests!: Table<OfflineRequest, number>;
  comments!: Table<OfflineComment, number>;
  attachments!: Table<OfflineAttachment, number>;
  syncQueue!: Table<SyncQueue, number>;

  constructor() {
    super('TaskFlowDB');
    
    this.version(1).stores({
      requests: '++id, serverId, companyId, divisionId, typeId, status, createdBy, assignedTo, syncStatus, createdAt',
      comments: '++id, serverId, requestId, createdBy, syncStatus, createdAt',
      attachments: '++id, serverId, requestId, uploadedBy, syncStatus, createdAt',
      syncQueue: '++id, type, action, entityType, entityId, attempts, createdAt',
    });
  }
}

export const db = new TaskFlowDB();

// Sync functions
export const addToSyncQueue = async (
  type: SyncQueue['type'],
  action: SyncQueue['action'],
  entityType: string,
  entityId: number,
  data: any
) => {
  await db.syncQueue.add({
    type,
    action,
    entityType,
    entityId,
    data,
    attempts: 0,
    maxAttempts: 5,
    createdAt: new Date(),
  });
};

export const processSyncQueue = async () => {
  // This will be implemented with actual API calls
  const queueItems = await db.syncQueue
    .where('attempts')
    .below(5)
    .toArray();

  console.log('Processing sync queue:', queueItems.length, 'items');
  
  // TODO: Implement actual sync logic with backend API
};

export const clearSyncedItems = async () => {
  await db.syncQueue.where('attempts').aboveOrEqual(5).delete();
};
