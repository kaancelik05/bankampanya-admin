import { computed, effect, inject, Injectable, signal, WritableSignal } from '@angular/core';
import {
  adminAssistantPromptsMock,
  adminCampaignsMock,
  adminCreditsMock,
  adminNotificationsMock,
  adminSettingsMock,
  adminTrackingMock,
  adminUserSummariesMock,
} from '../models/admin.mock-data';
import {
  AdminAssistantPrompt,
  AdminAssistantPromptUpsertPayload,
  AdminCampaign,
  AdminCampaignUpsertPayload,
  AdminCreditOffer,
  AdminCreditUpsertPayload,
  AdminDashboardSnapshot,
  AdminNotification,
  AdminNotificationUpsertPayload,
  AdminSettingItem,
  AdminTrackingItem,
  AdminTrackingUpsertPayload,
  AdminUserSummary,
} from '../models/admin.models';
import { AdminApiService } from './admin-api.service';
import {
  mapAdminAssistantPromptFromApi,
  mapAdminCampaignFromApi,
  mapAdminCreditFromApi,
  mapAdminNotificationFromApi,
  mapAdminTrackingFromApi,
} from './admin-data.mapper';

const STORAGE_KEYS = {
  campaigns: 'bankampanya.admin.campaigns',
  credits: 'bankampanya.admin.credits',
  notifications: 'bankampanya.admin.notifications',
  tracking: 'bankampanya.admin.tracking',
  assistantPrompts: 'bankampanya.admin.assistantPrompts',
  userSummaries: 'bankampanya.admin.userSummaries',
  settings: 'bankampanya.admin.settings',
} as const;

@Injectable({ providedIn: 'root' })
export class AdminDataService {
  private readonly adminApi = inject(AdminApiService);

  private readonly campaignsState = signal<AdminCampaign[]>(
    this.readStorage(STORAGE_KEYS.campaigns, adminCampaignsMock).map(mapAdminCampaignFromApi),
  );
  private readonly creditsState = signal<AdminCreditOffer[]>(
    this.readStorage(STORAGE_KEYS.credits, adminCreditsMock).map(mapAdminCreditFromApi),
  );
  private readonly notificationsState = signal<AdminNotification[]>(
    this.readStorage(STORAGE_KEYS.notifications, adminNotificationsMock).map(mapAdminNotificationFromApi),
  );
  private readonly trackingState = signal<AdminTrackingItem[]>(
    this.readStorage(STORAGE_KEYS.tracking, adminTrackingMock).map(mapAdminTrackingFromApi),
  );
  private readonly assistantPromptsState = signal<AdminAssistantPrompt[]>(
    this.readStorage(STORAGE_KEYS.assistantPrompts, adminAssistantPromptsMock).map(mapAdminAssistantPromptFromApi),
  );
  private readonly userSummariesState = signal<AdminUserSummary[]>(
    this.readStorage(STORAGE_KEYS.userSummaries, adminUserSummariesMock),
  );
  private readonly settingsState = signal<AdminSettingItem[]>(this.readStorage(STORAGE_KEYS.settings, adminSettingsMock));
  private readonly isHydrating = signal(false);

  campaigns = this.campaignsState.asReadonly();
  credits = this.creditsState.asReadonly();
  notifications = this.notificationsState.asReadonly();
  tracking = this.trackingState.asReadonly();
  assistantPrompts = this.assistantPromptsState.asReadonly();
  userSummaries = this.userSummariesState.asReadonly();
  settings = this.settingsState.asReadonly();

  liveCampaignCount = computed(() => this.campaigns().filter((item) => item.status === 'live').length);
  draftCampaignCount = computed(() => this.campaigns().filter((item) => item.status === 'draft').length);
  progressiveCampaignCount = computed(() => this.campaigns().filter((item) => item.isProgressive).length);

  liveCreditCount = computed(() => this.credits().filter((item) => item.status === 'live').length);
  draftCreditCount = computed(() => this.credits().filter((item) => item.status === 'draft').length);

  liveNotificationCount = computed(() => this.notifications().filter((item) => item.status === 'live').length);
  draftNotificationCount = computed(() => this.notifications().filter((item) => item.status === 'draft').length);

  activeTrackingCount = computed(() => this.tracking().filter((item) => item.status === 'active').length);
  nearCompleteTrackingCount = computed(() => this.tracking().filter((item) => item.status === 'near-complete').length);

  dashboardSnapshot = computed<AdminDashboardSnapshot>(() => ({
    liveCampaignCount: this.liveCampaignCount(),
    draftCampaignCount: this.draftCampaignCount(),
    progressiveCampaignCount: this.progressiveCampaignCount(),
    liveCreditCount: this.liveCreditCount(),
    draftCreditCount: this.draftCreditCount(),
    liveNotificationCount: this.liveNotificationCount(),
    draftNotificationCount: this.draftNotificationCount(),
    activeTrackingCount: this.activeTrackingCount(),
    nearCompleteTrackingCount: this.nearCompleteTrackingCount(),
  }));

  constructor() {
    effect(() => {
      if (this.isHydrating()) {
        return;
      }

      this.writeStorage(STORAGE_KEYS.campaigns, this.campaignsState());
      this.writeStorage(STORAGE_KEYS.credits, this.creditsState());
      this.writeStorage(STORAGE_KEYS.notifications, this.notificationsState());
      this.writeStorage(STORAGE_KEYS.tracking, this.trackingState());
      this.writeStorage(STORAGE_KEYS.assistantPrompts, this.assistantPromptsState());
      this.writeStorage(STORAGE_KEYS.userSummaries, this.userSummariesState());
      this.writeStorage(STORAGE_KEYS.settings, this.settingsState());
    });
  }

  async loadRemoteSnapshot() {
    this.isHydrating.set(true);

    try {
      const [campaigns, credits, notifications, tracking, assistantPrompts] = await Promise.all([
        this.adminApi.listCampaigns(),
        this.adminApi.listCredits(),
        this.adminApi.listNotifications(),
        this.adminApi.listTracking(),
        this.adminApi.listAssistantPrompts(),
      ]);

      this.campaignsState.set(campaigns.items.map(mapAdminCampaignFromApi));
      this.creditsState.set(credits.items.map(mapAdminCreditFromApi));
      this.notificationsState.set(notifications.items.map(mapAdminNotificationFromApi));
      this.trackingState.set(tracking.items.map(mapAdminTrackingFromApi));
      this.assistantPromptsState.set(assistantPrompts.items.map(mapAdminAssistantPromptFromApi));
    } finally {
      this.isHydrating.set(false);
    }
  }

  getCampaignById(id: string) {
    return computed(() => this.findById(this.campaignsState, id));
  }

  getCreditById(id: string) {
    return computed(() => this.findById(this.creditsState, id));
  }

  getNotificationById(id: string) {
    return computed(() => this.findById(this.notificationsState, id));
  }

  getTrackingById(id: string) {
    return computed(() => this.findById(this.trackingState, id));
  }

  getAssistantPromptById(id: string) {
    return computed(() => this.findById(this.assistantPromptsState, id));
  }

  async createCampaign(payload: AdminCampaignUpsertPayload) {
    const created = mapAdminCampaignFromApi(await this.adminApi.createCampaign(payload));
    return this.createLocalEntity(this.campaignsState, created);
  }

  async updateCampaign(id: string, payload: Partial<AdminCampaignUpsertPayload>) {
    const current = this.findById(this.campaignsState, id);

    if (!current) {
      return;
    }

    const updated = mapAdminCampaignFromApi(await this.adminApi.updateCampaign(id, { ...current, ...payload }));
    this.replaceLocalEntity(this.campaignsState, id, updated);
  }

  async createCredit(payload: AdminCreditUpsertPayload) {
    const created = mapAdminCreditFromApi(await this.adminApi.createCredit(payload));
    return this.createLocalEntity(this.creditsState, created);
  }

  async updateCredit(id: string, payload: Partial<AdminCreditUpsertPayload>) {
    const current = this.findById(this.creditsState, id);

    if (!current) {
      return;
    }

    const updated = mapAdminCreditFromApi(await this.adminApi.updateCredit(id, { ...current, ...payload }));
    this.replaceLocalEntity(this.creditsState, id, updated);
  }

  async createNotification(payload: AdminNotificationUpsertPayload) {
    const created = mapAdminNotificationFromApi(await this.adminApi.createNotification(payload));
    return this.createLocalEntity(this.notificationsState, created);
  }

  async updateNotification(id: string, payload: Partial<AdminNotificationUpsertPayload>) {
    const current = this.findById(this.notificationsState, id);

    if (!current) {
      return;
    }

    const updated = mapAdminNotificationFromApi(await this.adminApi.updateNotification(id, { ...current, ...payload }));
    this.replaceLocalEntity(this.notificationsState, id, updated);
  }

  async createTracking(payload: AdminTrackingUpsertPayload) {
    const created = mapAdminTrackingFromApi(await this.adminApi.createTracking(payload));
    return this.createLocalEntity(this.trackingState, created);
  }

  async updateTracking(id: string, payload: Partial<AdminTrackingUpsertPayload>) {
    const current = this.findById(this.trackingState, id);

    if (!current) {
      return;
    }

    const updated = mapAdminTrackingFromApi(await this.adminApi.updateTracking(id, { ...current, ...payload }));
    this.replaceLocalEntity(this.trackingState, id, updated);
  }

  async createAssistantPrompt(payload: AdminAssistantPromptUpsertPayload) {
    const created = mapAdminAssistantPromptFromApi(await this.adminApi.createAssistantPrompt(payload));
    return this.createLocalEntity(this.assistantPromptsState, created);
  }

  async updateAssistantPrompt(id: string, payload: Partial<AdminAssistantPromptUpsertPayload>) {
    const current = this.findById(this.assistantPromptsState, id);

    if (!current) {
      return;
    }

    const updated = mapAdminAssistantPromptFromApi(await this.adminApi.updateAssistantPrompt(id, { ...current, ...payload }));
    this.replaceLocalEntity(this.assistantPromptsState, id, updated);
  }

  private findById<T extends { id: string }>(state: WritableSignal<T[]>, id: string) {
    return state().find((item) => item.id === id) ?? null;
  }

  private createLocalEntity<T extends { id: string }>(state: WritableSignal<T[]>, entity: T) {
    state.update((items) => [entity, ...items]);
    return entity;
  }

  private replaceLocalEntity<T extends { id: string }>(state: WritableSignal<T[]>, id: string, replacement: T) {
    state.update((items) => items.map((item) => (item.id === id ? replacement : item)));
  }

  private readStorage<T>(key: string, fallback: T): T {
    if (typeof window === 'undefined') {
      return fallback;
    }

    try {
      const raw = window.localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : fallback;
    } catch {
      return fallback;
    }
  }

  private writeStorage<T>(key: string, value: T) {
    if (typeof window === 'undefined') {
      return;
    }

    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // no-op for storage quota or private mode issues
    }
  }
}
