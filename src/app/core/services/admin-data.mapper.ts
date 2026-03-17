import {
  AdminAssistantPrompt,
  AdminCampaign,
  AdminCreditOffer,
  AdminNotification,
  AdminTrackingItem,
} from '../models/admin.models';
import {
  AdminAssistantPromptApiDto,
  AdminCampaignApiDto,
  AdminCreditApiDto,
  AdminNotificationApiDto,
  AdminTrackingApiDto,
} from './admin-api.models';

function mapPublishStatus(input: string | number): 'live' | 'draft' | 'archived' {
  if (typeof input === 'number') {
    if (input === 2) return 'live';
    if (input === 3) return 'archived';
    return 'draft';
  }

  switch (input.toLowerCase()) {
    case 'live':
      return 'live';
    case 'archived':
      return 'archived';
    default:
      return 'draft';
  }
}

function mapRewardType(input: string | number): 'cashback' | 'puan' | 'mil' {
  if (typeof input === 'number') {
    if (input === 2) return 'puan';
    if (input === 3) return 'mil';
    return 'cashback';
  }

  switch (input.toLowerCase()) {
    case 'puan':
      return 'puan';
    case 'mil':
      return 'mil';
    default:
      return 'cashback';
  }
}

function mapCreditType(input: string | number): AdminCreditOffer['type'] {
  if (typeof input === 'number') {
    if (input === 2) return 'Nakit Avans';
    if (input === 3) return 'Taksitli Nakit Avans';
    return 'Kredi';
  }

  return input as AdminCreditOffer['type'];
}

function mapCreditSubtype(input: string | number | null | undefined): AdminCreditOffer['subtype'] {
  if (input === null || input === undefined) {
    return undefined;
  }

  if (typeof input === 'number') {
    if (input === 2) return 'Konut';
    if (input === 3) return 'Taşıt';
    return 'İhtiyaç';
  }

  return input as AdminCreditOffer['subtype'];
}

function mapNotificationType(input: string | number): AdminNotification['type'] {
  if (typeof input === 'number') {
    if (input === 2) return 'tracking';
    if (input === 3) return 'credit';
    if (input === 4) return 'assistant';
    return 'campaign';
  }

  return input as AdminNotification['type'];
}

function mapNotificationTone(input: string | number): 'success' | 'warning' | 'info' | 'danger' {
  if (typeof input === 'number') {
    if (input === 1) return 'success';
    if (input === 2) return 'warning';
    if (input === 4) return 'danger';
    return 'info';
  }

  switch (input.toLowerCase()) {
    case 'success':
      return 'success';
    case 'warning':
      return 'warning';
    case 'danger':
      return 'danger';
    default:
      return 'info';
  }
}

function mapTrackingStatus(input: string | number | undefined): 'active' | 'near-complete' | 'completed' {
  if (typeof input === 'number') {
    if (input === 2) return 'near-complete';
    if (input === 3) return 'completed';
    return 'active';
  }

  if (!input) {
    return 'active';
  }

  switch (input.toLowerCase()) {
    case 'near_complete':
    case 'near-complete':
      return 'near-complete';
    case 'completed':
      return 'completed';
    default:
      return 'active';
  }
}

export const mapAdminCampaignFromApi = (payload: AdminCampaignApiDto): AdminCampaign => ({
  id: String(payload.id),
  bankName: payload.bankName,
  category: payload.category,
  title: payload.title,
  shortDescription: payload.shortDescription,
  rewardText: payload.rewardText,
  rewardType: mapRewardType(payload.rewardType),
  deadlineText: payload.deadlineText,
  validDateRange: payload.validDateRangeLabel ?? payload.validDateRange ?? '',
  status: mapPublishStatus(payload.status),
  isProgressive: payload.isProgressive,
  progressTarget: payload.progressTarget ?? undefined,
  nextActionText: payload.nextActionText ?? undefined,
  terms: [...payload.terms],
  createdAt: payload.createdAtUtc ?? payload.createdAt,
  updatedAt: payload.updatedAtUtc ?? payload.updatedAt,
  publishedAt: payload.publishedAtUtc ?? payload.publishedAt,
});

export const mapAdminCreditFromApi = (payload: AdminCreditApiDto): AdminCreditOffer => ({
  id: String(payload.id),
  bankName: payload.bankName,
  title: payload.title,
  type: mapCreditType(payload.type),
  subtype: mapCreditSubtype(payload.subtype),
  rate: payload.rate,
  amountRange: payload.amountRange,
  detailSummary: payload.detailSummary,
  terms: payload.terms ? [...payload.terms] : [],
  status: mapPublishStatus(payload.status),
  createdAt: payload.createdAtUtc ?? payload.createdAt,
  updatedAt: payload.updatedAtUtc ?? payload.updatedAt,
  publishedAt: payload.publishedAtUtc ?? payload.publishedAt,
});

export const mapAdminNotificationFromApi = (payload: AdminNotificationApiDto): AdminNotification => ({
  id: String(payload.id),
  type: mapNotificationType(payload.type),
  title: payload.title,
  body: payload.body,
  ctaLabel: payload.ctaLabel,
  route: payload.route,
  tone: mapNotificationTone(payload.tone),
  status: mapPublishStatus(payload.status),
  createdAt: payload.createdAtUtc ?? payload.createdAt,
  updatedAt: payload.updatedAtUtc ?? payload.updatedAt,
  publishedAt: payload.publishedAtUtc ?? payload.publishedAt,
});

export const mapAdminTrackingFromApi = (payload: AdminTrackingApiDto): AdminTrackingItem => ({
  id: String(payload.id),
  campaignId: String(payload.campaignId),
  bankName: payload.bankName,
  title: payload.title,
  description: payload.description,
  progressText: payload.defaultProgressTarget ? `0 / ${payload.defaultProgressTarget}` : '-',
  status: mapTrackingStatus(payload.progressStatus),
  requirementText: payload.requirementText,
  nextActionText: payload.nextActionText,
  rewardText: payload.rewardText,
  progressTarget: payload.defaultProgressTarget ?? undefined,
  publishStatus: payload.status !== undefined ? mapPublishStatus(payload.status) : undefined,
  createdAt: payload.createdAtUtc ?? payload.createdAt,
  updatedAt: payload.updatedAtUtc ?? payload.updatedAt,
  publishedAt: payload.publishedAtUtc ?? payload.publishedAt,
});

export const mapAdminAssistantPromptFromApi = (payload: AdminAssistantPromptApiDto): AdminAssistantPrompt => ({
  id: String(payload.id),
  text: payload.text,
  tone: payload.tone,
  createdAt: payload.createdAtUtc ?? payload.createdAt,
  updatedAt: payload.updatedAtUtc ?? payload.updatedAt,
});
