export type AdminCampaignStatus = 'live' | 'draft' | 'archived';
export type AdminRewardType = 'cashback' | 'puan' | 'mil';
export type AdminCreditType = 'Kredi' | 'Nakit Avans' | 'Taksitli Nakit Avans';
export type AdminNotificationType = 'campaign' | 'tracking' | 'credit' | 'assistant';
export type AdminTrackingStatus = 'active' | 'near-complete' | 'completed';

export type AdminEntityMeta = {
  createdAt?: string;
  updatedAt?: string;
  publishedAt?: string;
};

export type AdminCampaign = AdminEntityMeta & {
  id: string;
  bankName: string;
  title: string;
  shortDescription: string;
  rewardText: string;
  rewardType: AdminRewardType;
  category: string;
  deadlineText: string;
  validDateRange: string;
  status: AdminCampaignStatus;
  isProgressive: boolean;
  progressTarget?: number;
  nextActionText?: string;
  terms: string[];
};

export type AdminCampaignUpsertPayload = {
  bankName: string;
  category: string;
  title: string;
  shortDescription: string;
  rewardText: string;
  rewardType: AdminRewardType;
  deadlineText: string;
  validDateRange: string;
  status: AdminCampaignStatus;
  isProgressive: boolean;
  progressTarget?: number;
  nextActionText?: string;
  terms: string[];
};

export type AdminCreditOffer = AdminEntityMeta & {
  id: string;
  bankName: string;
  title: string;
  type: AdminCreditType;
  subtype?: 'İhtiyaç' | 'Konut' | 'Taşıt';
  rate: string;
  amountRange: string;
  detailSummary: string;
  terms: string[];
  status: AdminCampaignStatus;
};

export type AdminCreditUpsertPayload = {
  bankName: string;
  title: string;
  type: AdminCreditType;
  subtype?: 'İhtiyaç' | 'Konut' | 'Taşıt';
  rate: string;
  amountRange: string;
  detailSummary: string;
  terms: string[];
  status: AdminCampaignStatus;
};

export type AdminNotification = AdminEntityMeta & {
  id: string;
  type: AdminNotificationType;
  title: string;
  body: string;
  ctaLabel: string;
  route: string;
  tone: 'success' | 'warning' | 'info' | 'danger';
  status: AdminCampaignStatus;
};

export type AdminNotificationUpsertPayload = {
  type: AdminNotificationType;
  title: string;
  body: string;
  ctaLabel: string;
  route: string;
  tone: 'success' | 'warning' | 'info' | 'danger';
  status: AdminCampaignStatus;
};

export type AdminTrackingItem = AdminEntityMeta & {
  id: string;
  campaignId: string;
  bankName: string;
  title: string;
  description: string;
  progressText: string;
  status: AdminTrackingStatus;
  requirementText: string;
  nextActionText: string;
  rewardText: string;
  progressTarget?: number;
  publishStatus?: 'live' | 'draft' | 'archived';
};

export type AdminTrackingUpsertPayload = {
  campaignId: string;
  bankName: string;
  title: string;
  description: string;
  progressText: string;
  status: AdminTrackingStatus;
  requirementText: string;
  nextActionText: string;
  rewardText: string;
};

export type AdminAssistantPrompt = AdminEntityMeta & {
  id: string;
  text: string;
  tone: string;
};

export type AdminAssistantPromptUpsertPayload = {
  text: string;
  tone: string;
};

export type AdminUserSummary = AdminEntityMeta & {
  id: string;
  fullName: string;
  summary: string;
};

export type AdminSettingItem = AdminEntityMeta & {
  id: string;
  title: string;
  description: string;
};

export type AdminDashboardSnapshot = {
  liveCampaignCount: number;
  draftCampaignCount: number;
  progressiveCampaignCount: number;
  liveCreditCount: number;
  draftCreditCount: number;
  liveNotificationCount: number;
  draftNotificationCount: number;
  activeTrackingCount: number;
  nearCompleteTrackingCount: number;
};

export type AdminCollectionKey =
  | 'campaigns'
  | 'credits'
  | 'notifications'
  | 'tracking'
  | 'assistantPrompts'
  | 'userSummaries'
  | 'settings';
