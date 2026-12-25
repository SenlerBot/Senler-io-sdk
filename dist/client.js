"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AiSenlerClient = void 0;
const runtime_1 = require("./generated/runtime");
const auth_1 = require("./auth");
const AccessApi_1 = require("./generated/apis/AccessApi");
const AccessInvitationsApi_1 = require("./generated/apis/AccessInvitationsApi");
const AdvertisingApi_1 = require("./generated/apis/AdvertisingApi");
const AgentAssignmentRulesApi_1 = require("./generated/apis/AgentAssignmentRulesApi");
const AgentAuthoringApi_1 = require("./generated/apis/AgentAuthoringApi");
const AgentInstalledAppToolsApi_1 = require("./generated/apis/AgentInstalledAppToolsApi");
const AgentLandingBlocksApi_1 = require("./generated/apis/AgentLandingBlocksApi");
const AgentsApi_1 = require("./generated/apis/AgentsApi");
const AgentsAcquisitionApi_1 = require("./generated/apis/AgentsAcquisitionApi");
const AgentsAvatarApi_1 = require("./generated/apis/AgentsAvatarApi");
const AgentsLandingApi_1 = require("./generated/apis/AgentsLandingApi");
const AgentTrainingApi_1 = require("./generated/apis/AgentTrainingApi");
const AIProviderAccountsApi_1 = require("./generated/apis/AIProviderAccountsApi");
const AmbassadorReferralsApi_1 = require("./generated/apis/AmbassadorReferralsApi");
const AnalyticsApi_1 = require("./generated/apis/AnalyticsApi");
const AppAccessGrantsApi_1 = require("./generated/apis/AppAccessGrantsApi");
const AppAgentEventsApi_1 = require("./generated/apis/AppAgentEventsApi");
const AppAnalyticsApi_1 = require("./generated/apis/AppAnalyticsApi");
const AppAutomationEventsApi_1 = require("./generated/apis/AppAutomationEventsApi");
const AppCatalogApi_1 = require("./generated/apis/AppCatalogApi");
const AppDocumentationApi_1 = require("./generated/apis/AppDocumentationApi");
const AppInstallationSetupApi_1 = require("./generated/apis/AppInstallationSetupApi");
const AppsApi_1 = require("./generated/apis/AppsApi");
const AppsCoverApi_1 = require("./generated/apis/AppsCoverApi");
const AppsIconApi_1 = require("./generated/apis/AppsIconApi");
const AppsMembersApi_1 = require("./generated/apis/AppsMembersApi");
const AppsWebhooksApi_1 = require("./generated/apis/AppsWebhooksApi");
const AppVariablesApi_1 = require("./generated/apis/AppVariablesApi");
const AppVersionsApi_1 = require("./generated/apis/AppVersionsApi");
const AppVersionStepsApi_1 = require("./generated/apis/AppVersionStepsApi");
const AttachmentsApi_1 = require("./generated/apis/AttachmentsApi");
const AuditApi_1 = require("./generated/apis/AuditApi");
const AutomationPerformanceApi_1 = require("./generated/apis/AutomationPerformanceApi");
const AutomationsApi_1 = require("./generated/apis/AutomationsApi");
const BillingApi_1 = require("./generated/apis/BillingApi");
const BookingsApi_1 = require("./generated/apis/BookingsApi");
const ChannelsApi_1 = require("./generated/apis/ChannelsApi");
const ChannelsAvitoApi_1 = require("./generated/apis/ChannelsAvitoApi");
const ChannelsDiscordApi_1 = require("./generated/apis/ChannelsDiscordApi");
const ChannelsEmailApi_1 = require("./generated/apis/ChannelsEmailApi");
const ChannelsHistoryApi_1 = require("./generated/apis/ChannelsHistoryApi");
const ChannelsMAXApi_1 = require("./generated/apis/ChannelsMAXApi");
const ChannelsMetaApi_1 = require("./generated/apis/ChannelsMetaApi");
const ChannelsTelegramApi_1 = require("./generated/apis/ChannelsTelegramApi");
const ChannelsVKApi_1 = require("./generated/apis/ChannelsVKApi");
const ChannelsWidgetApi_1 = require("./generated/apis/ChannelsWidgetApi");
const ContactsApi_1 = require("./generated/apis/ContactsApi");
const ContactVariableDefinitionsApi_1 = require("./generated/apis/ContactVariableDefinitionsApi");
const ContactVariablesApi_1 = require("./generated/apis/ContactVariablesApi");
const CountriesApi_1 = require("./generated/apis/CountriesApi");
const DataSourcesApi_1 = require("./generated/apis/DataSourcesApi");
const DealsApi_1 = require("./generated/apis/DealsApi");
const DeliveriesApi_1 = require("./generated/apis/DeliveriesApi");
const DialogsApi_1 = require("./generated/apis/DialogsApi");
const DialogsManagementApi_1 = require("./generated/apis/DialogsManagementApi");
const DialogsMessagingApi_1 = require("./generated/apis/DialogsMessagingApi");
const DialogVariableDefinitionsApi_1 = require("./generated/apis/DialogVariableDefinitionsApi");
const DialogVariablesApi_1 = require("./generated/apis/DialogVariablesApi");
const EventsApi_1 = require("./generated/apis/EventsApi");
const FrontendVersionApi_1 = require("./generated/apis/FrontendVersionApi");
const FunnelsApi_1 = require("./generated/apis/FunnelsApi");
const KnowledgeBaseApi_1 = require("./generated/apis/KnowledgeBaseApi");
const LandingBlocksApi_1 = require("./generated/apis/LandingBlocksApi");
const LandingDomainsApi_1 = require("./generated/apis/LandingDomainsApi");
const LandingPlatformSettingsApi_1 = require("./generated/apis/LandingPlatformSettingsApi");
const LandingsApi_1 = require("./generated/apis/LandingsApi");
const LandingsPublicApi_1 = require("./generated/apis/LandingsPublicApi");
const LandingsPublicBookingApi_1 = require("./generated/apis/LandingsPublicBookingApi");
const LandingsPublicPlatformApi_1 = require("./generated/apis/LandingsPublicPlatformApi");
const MCPExternalUserCredentialsApi_1 = require("./generated/apis/MCPExternalUserCredentialsApi");
const MCPServersApi_1 = require("./generated/apis/MCPServersApi");
const MetricsConfigApi_1 = require("./generated/apis/MetricsConfigApi");
const MetricsDefinitionsApi_1 = require("./generated/apis/MetricsDefinitionsApi");
const MobileAppReleasesApi_1 = require("./generated/apis/MobileAppReleasesApi");
const ModelsApi_1 = require("./generated/apis/ModelsApi");
const OAuthApi_1 = require("./generated/apis/OAuthApi");
const PlatformsApi_1 = require("./generated/apis/PlatformsApi");
const ProcessesApi_1 = require("./generated/apis/ProcessesApi");
const ProductMetricsApi_1 = require("./generated/apis/ProductMetricsApi");
const ProjectAppsApi_1 = require("./generated/apis/ProjectAppsApi");
const ProjectsApi_1 = require("./generated/apis/ProjectsApi");
const ProjectsAvatarApi_1 = require("./generated/apis/ProjectsAvatarApi");
const ProjectsContactCreditLimitsApi_1 = require("./generated/apis/ProjectsContactCreditLimitsApi");
const ProjectVariablesApi_1 = require("./generated/apis/ProjectVariablesApi");
const ProjectWebhooksApi_1 = require("./generated/apis/ProjectWebhooksApi");
const PublicDocumentationApi_1 = require("./generated/apis/PublicDocumentationApi");
const PublicStatusApi_1 = require("./generated/apis/PublicStatusApi");
const ReadyMCPServersApi_1 = require("./generated/apis/ReadyMCPServersApi");
const ReferralProgramApi_1 = require("./generated/apis/ReferralProgramApi");
const ResourcePackagesApi_1 = require("./generated/apis/ResourcePackagesApi");
const SegmentConsentDocumentsPublicApi_1 = require("./generated/apis/SegmentConsentDocumentsPublicApi");
const SegmentsApi_1 = require("./generated/apis/SegmentsApi");
const SegmentsPublicApi_1 = require("./generated/apis/SegmentsPublicApi");
const SpacesApi_1 = require("./generated/apis/SpacesApi");
const StatisticsApi_1 = require("./generated/apis/StatisticsApi");
const StorageApi_1 = require("./generated/apis/StorageApi");
const SupportOperatorsApi_1 = require("./generated/apis/SupportOperatorsApi");
const SupportSchedulesApi_1 = require("./generated/apis/SupportSchedulesApi");
const TariffsApi_1 = require("./generated/apis/TariffsApi");
const TrafficMarksApi_1 = require("./generated/apis/TrafficMarksApi");
const DEFAULT_BASE_URL = 'https://api.senler.io';
class AiSenlerClient {
    constructor(config) {
        this.tokenState = {
            accessToken: config.accessToken,
            refreshToken: config.refreshToken,
            clientId: config.clientId,
            clientSecret: config.clientSecret,
        };
        const basePath = (config.baseUrl ?? DEFAULT_BASE_URL).replace(/\/+$/, '');
        const configuration = new runtime_1.Configuration({
            basePath,
            fetchApi: config.fetchApi,
            middleware: [
                (0, auth_1.createAuthMiddleware)({
                    tokenState: this.tokenState,
                    basePath,
                    fetchApi: config.fetchApi,
                    onTokenRefreshed: config.onTokenRefreshed,
                }),
            ],
        });
        this.access = new AccessApi_1.AccessApi(configuration);
        this.accessInvitations = new AccessInvitationsApi_1.AccessInvitationsApi(configuration);
        this.advertising = new AdvertisingApi_1.AdvertisingApi(configuration);
        this.agentAssignmentRules = new AgentAssignmentRulesApi_1.AgentAssignmentRulesApi(configuration);
        this.agentAuthoring = new AgentAuthoringApi_1.AgentAuthoringApi(configuration);
        this.agentInstalledAppTools = new AgentInstalledAppToolsApi_1.AgentInstalledAppToolsApi(configuration);
        this.agentLandingBlocks = new AgentLandingBlocksApi_1.AgentLandingBlocksApi(configuration);
        this.agents = new AgentsApi_1.AgentsApi(configuration);
        this.agentsAcquisition = new AgentsAcquisitionApi_1.AgentsAcquisitionApi(configuration);
        this.agentsAvatar = new AgentsAvatarApi_1.AgentsAvatarApi(configuration);
        this.agentsLanding = new AgentsLandingApi_1.AgentsLandingApi(configuration);
        this.agentTraining = new AgentTrainingApi_1.AgentTrainingApi(configuration);
        this.aiProviderAccounts = new AIProviderAccountsApi_1.AIProviderAccountsApi(configuration);
        this.ambassadorReferrals = new AmbassadorReferralsApi_1.AmbassadorReferralsApi(configuration);
        this.analytics = new AnalyticsApi_1.AnalyticsApi(configuration);
        this.appAccessGrants = new AppAccessGrantsApi_1.AppAccessGrantsApi(configuration);
        this.appAgentEvents = new AppAgentEventsApi_1.AppAgentEventsApi(configuration);
        this.appAnalytics = new AppAnalyticsApi_1.AppAnalyticsApi(configuration);
        this.appAutomationEvents = new AppAutomationEventsApi_1.AppAutomationEventsApi(configuration);
        this.appCatalog = new AppCatalogApi_1.AppCatalogApi(configuration);
        this.appDocumentation = new AppDocumentationApi_1.AppDocumentationApi(configuration);
        this.appInstallationSetup = new AppInstallationSetupApi_1.AppInstallationSetupApi(configuration);
        this.apps = new AppsApi_1.AppsApi(configuration);
        this.appsCover = new AppsCoverApi_1.AppsCoverApi(configuration);
        this.appsIcon = new AppsIconApi_1.AppsIconApi(configuration);
        this.appsMembers = new AppsMembersApi_1.AppsMembersApi(configuration);
        this.appsWebhooks = new AppsWebhooksApi_1.AppsWebhooksApi(configuration);
        this.appVariables = new AppVariablesApi_1.AppVariablesApi(configuration);
        this.appVersions = new AppVersionsApi_1.AppVersionsApi(configuration);
        this.appVersionSteps = new AppVersionStepsApi_1.AppVersionStepsApi(configuration);
        this.attachments = new AttachmentsApi_1.AttachmentsApi(configuration);
        this.audit = new AuditApi_1.AuditApi(configuration);
        this.automationPerformance = new AutomationPerformanceApi_1.AutomationPerformanceApi(configuration);
        this.automations = new AutomationsApi_1.AutomationsApi(configuration);
        this.billing = new BillingApi_1.BillingApi(configuration);
        this.bookings = new BookingsApi_1.BookingsApi(configuration);
        this.channels = new ChannelsApi_1.ChannelsApi(configuration);
        this.channelsAvito = new ChannelsAvitoApi_1.ChannelsAvitoApi(configuration);
        this.channelsDiscord = new ChannelsDiscordApi_1.ChannelsDiscordApi(configuration);
        this.channelsEmail = new ChannelsEmailApi_1.ChannelsEmailApi(configuration);
        this.channelsHistory = new ChannelsHistoryApi_1.ChannelsHistoryApi(configuration);
        this.channelsMAX = new ChannelsMAXApi_1.ChannelsMAXApi(configuration);
        this.channelsMeta = new ChannelsMetaApi_1.ChannelsMetaApi(configuration);
        this.channelsTelegram = new ChannelsTelegramApi_1.ChannelsTelegramApi(configuration);
        this.channelsVK = new ChannelsVKApi_1.ChannelsVKApi(configuration);
        this.channelsWidget = new ChannelsWidgetApi_1.ChannelsWidgetApi(configuration);
        this.contacts = new ContactsApi_1.ContactsApi(configuration);
        this.contactVariableDefinitions = new ContactVariableDefinitionsApi_1.ContactVariableDefinitionsApi(configuration);
        this.contactVariables = new ContactVariablesApi_1.ContactVariablesApi(configuration);
        this.countries = new CountriesApi_1.CountriesApi(configuration);
        this.dataSources = new DataSourcesApi_1.DataSourcesApi(configuration);
        this.deals = new DealsApi_1.DealsApi(configuration);
        this.deliveries = new DeliveriesApi_1.DeliveriesApi(configuration);
        this.dialogs = new DialogsApi_1.DialogsApi(configuration);
        this.dialogsManagement = new DialogsManagementApi_1.DialogsManagementApi(configuration);
        this.dialogsMessaging = new DialogsMessagingApi_1.DialogsMessagingApi(configuration);
        this.dialogVariableDefinitions = new DialogVariableDefinitionsApi_1.DialogVariableDefinitionsApi(configuration);
        this.dialogVariables = new DialogVariablesApi_1.DialogVariablesApi(configuration);
        this.events = new EventsApi_1.EventsApi(configuration);
        this.frontendVersion = new FrontendVersionApi_1.FrontendVersionApi(configuration);
        this.funnels = new FunnelsApi_1.FunnelsApi(configuration);
        this.knowledgeBase = new KnowledgeBaseApi_1.KnowledgeBaseApi(configuration);
        this.landingBlocks = new LandingBlocksApi_1.LandingBlocksApi(configuration);
        this.landingDomains = new LandingDomainsApi_1.LandingDomainsApi(configuration);
        this.landingPlatformSettings = new LandingPlatformSettingsApi_1.LandingPlatformSettingsApi(configuration);
        this.landings = new LandingsApi_1.LandingsApi(configuration);
        this.landingsPublic = new LandingsPublicApi_1.LandingsPublicApi(configuration);
        this.landingsPublicBooking = new LandingsPublicBookingApi_1.LandingsPublicBookingApi(configuration);
        this.landingsPublicPlatform = new LandingsPublicPlatformApi_1.LandingsPublicPlatformApi(configuration);
        this.mcpExternalUserCredentials = new MCPExternalUserCredentialsApi_1.MCPExternalUserCredentialsApi(configuration);
        this.mcpServers = new MCPServersApi_1.MCPServersApi(configuration);
        this.metricsConfig = new MetricsConfigApi_1.MetricsConfigApi(configuration);
        this.metricsDefinitions = new MetricsDefinitionsApi_1.MetricsDefinitionsApi(configuration);
        this.mobileAppReleases = new MobileAppReleasesApi_1.MobileAppReleasesApi(configuration);
        this.models = new ModelsApi_1.ModelsApi(configuration);
        this.oAuth = new OAuthApi_1.OAuthApi(configuration);
        this.platforms = new PlatformsApi_1.PlatformsApi(configuration);
        this.processes = new ProcessesApi_1.ProcessesApi(configuration);
        this.productMetrics = new ProductMetricsApi_1.ProductMetricsApi(configuration);
        this.projectApps = new ProjectAppsApi_1.ProjectAppsApi(configuration);
        this.projects = new ProjectsApi_1.ProjectsApi(configuration);
        this.projectsAvatar = new ProjectsAvatarApi_1.ProjectsAvatarApi(configuration);
        this.projectsContactCreditLimits = new ProjectsContactCreditLimitsApi_1.ProjectsContactCreditLimitsApi(configuration);
        this.projectVariables = new ProjectVariablesApi_1.ProjectVariablesApi(configuration);
        this.projectWebhooks = new ProjectWebhooksApi_1.ProjectWebhooksApi(configuration);
        this.publicDocumentation = new PublicDocumentationApi_1.PublicDocumentationApi(configuration);
        this.publicStatus = new PublicStatusApi_1.PublicStatusApi(configuration);
        this.readyMCPServers = new ReadyMCPServersApi_1.ReadyMCPServersApi(configuration);
        this.referralProgram = new ReferralProgramApi_1.ReferralProgramApi(configuration);
        this.resourcePackages = new ResourcePackagesApi_1.ResourcePackagesApi(configuration);
        this.segmentConsentDocumentsPublic = new SegmentConsentDocumentsPublicApi_1.SegmentConsentDocumentsPublicApi(configuration);
        this.segments = new SegmentsApi_1.SegmentsApi(configuration);
        this.segmentsPublic = new SegmentsPublicApi_1.SegmentsPublicApi(configuration);
        this.spaces = new SpacesApi_1.SpacesApi(configuration);
        this.statistics = new StatisticsApi_1.StatisticsApi(configuration);
        this.storage = new StorageApi_1.StorageApi(configuration);
        this.supportOperators = new SupportOperatorsApi_1.SupportOperatorsApi(configuration);
        this.supportSchedules = new SupportSchedulesApi_1.SupportSchedulesApi(configuration);
        this.tariffs = new TariffsApi_1.TariffsApi(configuration);
        this.trafficMarks = new TrafficMarksApi_1.TrafficMarksApi(configuration);
    }
    /** Update the access token for all subsequent requests. */
    set accessToken(token) {
        this.tokenState.accessToken = token;
    }
    get accessToken() {
        return this.tokenState.accessToken;
    }
    /** Update the refresh token. */
    set refreshToken(token) {
        this.tokenState.refreshToken = token;
    }
    get refreshToken() {
        return this.tokenState.refreshToken;
    }
}
exports.AiSenlerClient = AiSenlerClient;
