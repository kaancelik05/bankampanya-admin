import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { AdminCreditOffer } from '../models/admin.models';
import {
  AdminApiCollectionResponse,
  AdminAssistantPromptApiDto,
  AdminAssistantPromptCreateRequest,
  AdminAssistantPromptListParams,
  AdminAssistantPromptUpdateRequest,
  AdminCampaignApiDto,
  AdminCampaignCreateRequest,
  AdminCampaignListParams,
  AdminCampaignUpdateRequest,
  AdminCreditApiDto,
  AdminCreditCreateRequest,
  AdminCreditListParams,
  AdminCreditUpdateRequest,
  AdminDashboardSummaryResponse,
  AdminNotificationApiDto,
  AdminNotificationCreateRequest,
  AdminNotificationListParams,
  AdminNotificationUpdateRequest,
  AdminTrackingApiDto,
  AdminTrackingCreateRequest,
  AdminTrackingListParams,
  AdminTrackingUpdateRequest,
} from './admin-api.models';

function mapCreditTypeForApi(input: AdminCreditOffer['type']): number {
  switch (input) {
    case 'Nakit Avans':
      return 2;
    case 'Taksitli Nakit Avans':
      return 3;
    default:
      return 1;
  }
}

function mapCreditSubtypeForApi(input: AdminCreditOffer['subtype'] | undefined): number | undefined {
  switch (input) {
    case 'İhtiyaç':
      return 1;
    case 'Konut':
      return 2;
    case 'Taşıt':
      return 3;
    default:
      return undefined;
  }
}

function mapNotificationTypeForApi(input: 'campaign' | 'tracking' | 'credit' | 'assistant'): number {
  switch (input) {
    case 'tracking':
      return 2;
    case 'credit':
      return 3;
    case 'assistant':
      return 4;
    default:
      return 1;
  }
}

function mapNotificationToneForApi(input: 'success' | 'warning' | 'info' | 'danger'): number {
  switch (input) {
    case 'success':
      return 1;
    case 'warning':
      return 2;
    case 'danger':
      return 4;
    default:
      return 3;
  }
}

type TrackingProgressStatus = 'active' | 'near-complete' | 'completed';

function mapTrackingProgressStatusForApi(input: TrackingProgressStatus): number {
  switch (input) {
    case 'near-complete':
      return 2;
    case 'completed':
      return 3;
    default:
      return 1;
  }
}

@Injectable({ providedIn: 'root' })
export class AdminApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:5263/api/admin';

  async listCampaigns(params?: AdminCampaignListParams): Promise<AdminApiCollectionResponse<AdminCampaignApiDto>> {
    const items = await this.request<AdminCampaignApiDto[]>('GET', '/campaigns', undefined, params);
    return { items, total: items.length };
  }

  async getCampaignById(id: string): Promise<AdminCampaignApiDto> {
    return this.request<AdminCampaignApiDto>('GET', `/campaigns/${id}`);
  }

  async createCampaign(payload: AdminCampaignCreateRequest): Promise<AdminCampaignApiDto> {
    return this.request<AdminCampaignApiDto>('POST', '/campaigns', this.mapCampaignPayload(payload));
  }

  async updateCampaign(id: string, payload: AdminCampaignUpdateRequest): Promise<AdminCampaignApiDto> {
    return this.request<AdminCampaignApiDto>('PUT', `/campaigns/${id}`, this.mapCampaignPayload(payload));
  }

  async listCredits(params?: AdminCreditListParams): Promise<AdminApiCollectionResponse<AdminCreditApiDto>> {
    const items = await this.request<AdminCreditApiDto[]>('GET', '/credits', undefined, params);
    return { items, total: items.length };
  }

  async getCreditById(id: string): Promise<AdminCreditApiDto> {
    return this.request<AdminCreditApiDto>('GET', `/credits/${id}`);
  }

  async createCredit(payload: AdminCreditCreateRequest): Promise<AdminCreditApiDto> {
    return this.request<AdminCreditApiDto>('POST', '/credits', this.mapCreditPayload(payload));
  }

  async updateCredit(id: string, payload: AdminCreditUpdateRequest): Promise<AdminCreditApiDto> {
    return this.request<AdminCreditApiDto>('PUT', `/credits/${id}`, this.mapCreditPayload(payload));
  }

  async listNotifications(params?: AdminNotificationListParams): Promise<AdminApiCollectionResponse<AdminNotificationApiDto>> {
    const items = await this.request<AdminNotificationApiDto[]>('GET', '/notifications', undefined, params);
    return { items, total: items.length };
  }

  async getNotificationById(id: string): Promise<AdminNotificationApiDto> {
    return this.request<AdminNotificationApiDto>('GET', `/notifications/${id}`);
  }

  async createNotification(payload: AdminNotificationCreateRequest): Promise<AdminNotificationApiDto> {
    return this.request<AdminNotificationApiDto>('POST', '/notifications', this.mapNotificationPayload(payload));
  }

  async updateNotification(id: string, payload: AdminNotificationUpdateRequest): Promise<AdminNotificationApiDto> {
    return this.request<AdminNotificationApiDto>('PUT', `/notifications/${id}`, this.mapNotificationPayload(payload));
  }

  async listTracking(params?: AdminTrackingListParams): Promise<AdminApiCollectionResponse<AdminTrackingApiDto>> {
    const items = await this.request<AdminTrackingApiDto[]>('GET', '/tracking', undefined, params);
    return { items, total: items.length };
  }

  async getTrackingById(id: string): Promise<AdminTrackingApiDto> {
    return this.request<AdminTrackingApiDto>('GET', `/tracking/${id}`);
  }

  async createTracking(payload: AdminTrackingCreateRequest): Promise<AdminTrackingApiDto> {
    return this.request<AdminTrackingApiDto>('POST', '/tracking', this.mapTrackingPayload(payload));
  }

  async updateTracking(id: string, payload: AdminTrackingUpdateRequest): Promise<AdminTrackingApiDto> {
    return this.request<AdminTrackingApiDto>('PUT', `/tracking/${id}`, this.mapTrackingPayload(payload));
  }

  async listAssistantPrompts(
    params?: AdminAssistantPromptListParams,
  ): Promise<AdminApiCollectionResponse<AdminAssistantPromptApiDto>> {
    const items = await this.request<AdminAssistantPromptApiDto[]>('GET', '/assistant-prompts', undefined, params);
    return { items, total: items.length };
  }

  async getAssistantPromptById(id: string): Promise<AdminAssistantPromptApiDto> {
    return this.request<AdminAssistantPromptApiDto>('GET', `/assistant-prompts/${id}`);
  }

  async createAssistantPrompt(payload: AdminAssistantPromptCreateRequest): Promise<AdminAssistantPromptApiDto> {
    return this.request<AdminAssistantPromptApiDto>('POST', '/assistant-prompts', payload);
  }

  async updateAssistantPrompt(id: string, payload: AdminAssistantPromptUpdateRequest): Promise<AdminAssistantPromptApiDto> {
    return this.request<AdminAssistantPromptApiDto>('PUT', `/assistant-prompts/${id}`, payload);
  }

  async getDashboardSummary(): Promise<AdminDashboardSummaryResponse> {
    return this.request<AdminDashboardSummaryResponse>('GET', '/dashboard-summary');
  }

  private async request<T>(method: 'GET' | 'POST' | 'PUT', path: string, body?: unknown, query?: Record<string, unknown>) {
    const params = this.toHttpParams(query);
    return this.http
      .request<T>(method, `${this.baseUrl}${path}`, {
        body,
        params,
      })
      .toPromise()
      .then((response) => response as T);
  }

  private mapCampaignPayload(payload: AdminCampaignCreateRequest | AdminCampaignUpdateRequest) {
    return {
      bankName: payload.bankName,
      category: payload.category,
      title: payload.title,
      shortDescription: payload.shortDescription,
      rewardText: payload.rewardText,
      rewardType: payload.rewardType,
      deadlineText: payload.deadlineText,
      validDateRangeLabel: payload.validDateRange,
      status: payload.status,
      isProgressive: payload.isProgressive,
      progressTarget: payload.progressTarget,
      nextActionText: payload.nextActionText,
      terms: payload.terms,
    };
  }

  private mapCreditPayload(payload: AdminCreditCreateRequest | AdminCreditUpdateRequest) {
    return {
      bankName: payload.bankName,
      title: payload.title,
      type: mapCreditTypeForApi(payload.type),
      subtype: mapCreditSubtypeForApi(payload.subtype),
      rate: payload.rate,
      amountRange: payload.amountRange,
      detailSummary: payload.detailSummary,
      terms: payload.terms,
      status: payload.status,
    };
  }

  private mapNotificationPayload(payload: AdminNotificationCreateRequest | AdminNotificationUpdateRequest) {
    return {
      type: mapNotificationTypeForApi(payload.type),
      title: payload.title,
      body: payload.body,
      ctaLabel: payload.ctaLabel,
      route: payload.route,
      tone: mapNotificationToneForApi(payload.tone),
      status: payload.status,
    };
  }

  private mapTrackingPayload(payload: AdminTrackingCreateRequest | AdminTrackingUpdateRequest) {
    const progressTarget = Number(payload.progressText.split('/').pop()?.trim());

    return {
      campaignId: payload.campaignId,
      bankName: payload.bankName,
      title: payload.title,
      description: payload.description,
      requirementText: payload.requirementText,
      nextActionText: payload.nextActionText,
      rewardText: payload.rewardText,
      defaultProgressTarget: Number.isFinite(progressTarget) ? progressTarget : undefined,
      progressStatus: mapTrackingProgressStatusForApi(payload.status),
      status: 2,
    };
  }

  private toHttpParams(query?: Record<string, unknown>) {
    let params = new HttpParams();

    if (!query) {
      return params;
    }

    Object.entries(query).forEach(([key, value]) => {
      if (value === undefined || value === null || value === '') {
        return;
      }

      params = params.set(key, String(value));
    });

    return params;
  }
}
