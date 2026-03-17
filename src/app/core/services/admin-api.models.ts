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
  AdminTrackingItem,
  AdminTrackingUpsertPayload,
} from '../models/admin.models';

export type AdminApiCollectionResponse<T> = {
  items: T[];
  total: number;
};

export type AdminApiError = {
  message: string;
  code?: string;
  fields?: Record<string, string>;
};

export type AdminCampaignListParams = {
  status?: AdminCampaign['status'];
  category?: string;
  bankName?: string;
  search?: string;
};

export type AdminCreditListParams = {
  status?: AdminCreditOffer['status'];
  type?: AdminCreditOffer['type'];
  search?: string;
};

export type AdminNotificationListParams = {
  status?: AdminNotification['status'];
  type?: AdminNotification['type'];
  search?: string;
};

export type AdminTrackingListParams = {
  status?: AdminTrackingItem['status'];
  campaignId?: string;
  progressStatus?: string;
  search?: string;
};

export type AdminAssistantPromptListParams = {
  tone?: string;
  search?: string;
};

export type AdminDashboardSummaryResponse = AdminDashboardSnapshot;

export type AdminCampaignApiDto = {
  id: string;
  bankName: string;
  category: string;
  title: string;
  shortDescription: string;
  rewardText: string;
  rewardType: string | number;
  deadlineText: string;
  validDateRangeLabel?: string;
  validDateRange?: string;
  status: string | number;
  isProgressive: boolean;
  progressTarget?: number | null;
  nextActionText?: string | null;
  terms: string[];
  createdAtUtc?: string;
  updatedAtUtc?: string;
  publishedAtUtc?: string | null;
  createdAt?: string;
  updatedAt?: string;
  publishedAt?: string;
};

export type AdminCreditApiDto = {
  id: string;
  bankName: string;
  title: string;
  type: string | number;
  subtype?: string | number | null;
  rate: string;
  amountRange: string;
  detailSummary: string;
  terms?: string[];
  status: string | number;
  createdAtUtc?: string;
  updatedAtUtc?: string;
  publishedAtUtc?: string | null;
  createdAt?: string;
  updatedAt?: string;
  publishedAt?: string;
};

export type AdminNotificationApiDto = {
  id: string;
  type: string | number;
  title: string;
  body: string;
  ctaLabel: string;
  route: string;
  tone: string | number;
  status: string | number;
  createdAtUtc?: string;
  updatedAtUtc?: string;
  publishedAtUtc?: string | null;
  createdAt?: string;
  updatedAt?: string;
  publishedAt?: string;
};

export type AdminTrackingApiDto = {
  id: string;
  campaignId: string;
  bankName: string;
  title: string;
  description: string;
  requirementText: string;
  nextActionText: string;
  rewardText: string;
  defaultProgressTarget?: number | null;
  progressStatus?: string | number;
  status?: string | number;
  createdAtUtc?: string;
  updatedAtUtc?: string;
  publishedAtUtc?: string | null;
  createdAt?: string;
  updatedAt?: string;
  publishedAt?: string;
};

export type AdminAssistantPromptApiDto = {
  id: string;
  text: string;
  tone: string;
  createdAtUtc?: string;
  updatedAtUtc?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type AdminCampaignCreateRequest = AdminCampaignUpsertPayload;
export type AdminCampaignUpdateRequest = AdminCampaignUpsertPayload;

export type AdminCreditCreateRequest = AdminCreditUpsertPayload;
export type AdminCreditUpdateRequest = AdminCreditUpsertPayload;

export type AdminNotificationCreateRequest = AdminNotificationUpsertPayload;
export type AdminNotificationUpdateRequest = AdminNotificationUpsertPayload;

export type AdminTrackingCreateRequest = AdminTrackingUpsertPayload;
export type AdminTrackingUpdateRequest = AdminTrackingUpsertPayload;

export type AdminAssistantPromptCreateRequest = AdminAssistantPromptUpsertPayload;
export type AdminAssistantPromptUpdateRequest = AdminAssistantPromptUpsertPayload;
