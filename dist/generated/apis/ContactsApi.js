"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContactsImportFileUploadAcceptLanguageEnum = exports.ContactsImportFileStartAcceptLanguageEnum = exports.ContactsImportFileRetryAcceptLanguageEnum = exports.ContactsImportFileResumeAcceptLanguageEnum = exports.ContactsImportFilePreviewAcceptLanguageEnum = exports.ContactsImportFileInspectAcceptLanguageEnum = exports.ContactsImportAcceptLanguageEnum = exports.ContactsBulkPrepareAcceptLanguageEnum = exports.ContactsBulkPreparationAcceptLanguageEnum = exports.ChannelsActionsStartAutomationAcceptLanguageEnum = exports.ChannelsActionsAssignDialogAgentAcceptLanguageEnum = exports.ChannelsActionsAddToSegmentAcceptLanguageEnum = exports.ByVariableSelectionSearchAcceptLanguageEnum = exports.ByVariableSelectionExportAcceptLanguageEnum = exports.ByVariableSelectionCountAcceptLanguageEnum = exports.ByVariableSearchExistsAcceptLanguageEnum = exports.ByVariableSearchEqualsStringAcceptLanguageEnum = exports.ByVariableSearchEqualsNumberAcceptLanguageEnum = exports.ByVariableSearchEqualsNullAcceptLanguageEnum = exports.ByVariableSearchEqualsBooleanAcceptLanguageEnum = exports.ByVariableSearchArrayContainsAnyAcceptLanguageEnum = exports.ByVariableSearchArrayContainsAllAcceptLanguageEnum = exports.ByVariableSearchArrayContainsAcceptLanguageEnum = exports.ByVariableExportExistsAcceptLanguageEnum = exports.ByVariableExportEqualsStringAcceptLanguageEnum = exports.ByVariableExportEqualsNumberAcceptLanguageEnum = exports.ByVariableExportEqualsNullAcceptLanguageEnum = exports.ByVariableExportEqualsBooleanAcceptLanguageEnum = exports.ByVariableExportArrayNotEmptyAcceptLanguageEnum = exports.ByVariableExportArrayLengthEqualsAcceptLanguageEnum = exports.ByVariableExportArrayLengthAtMostAcceptLanguageEnum = exports.ByVariableExportArrayLengthAtLeastAcceptLanguageEnum = exports.ByVariableExportArrayEmptyAcceptLanguageEnum = exports.ByVariableExportArrayContainsAnyAcceptLanguageEnum = exports.ByVariableExportArrayContainsAllAcceptLanguageEnum = exports.ByVariableExportArrayContainsAcceptLanguageEnum = exports.ByVariableCountArrayContainsAnyAcceptLanguageEnum = exports.ByVariableCountArrayContainsAllAcceptLanguageEnum = exports.ByVariableCountArrayContainsAcceptLanguageEnum = exports.BulkRetryAcceptLanguageEnum = exports.BulkConfirmAcceptLanguageEnum = exports.AutomationOperationAcceptLanguageEnum = exports.AgentOperationAcceptLanguageEnum = exports.ActionsSyncProfileAcceptLanguageEnum = exports.ActionsStartAutomationAcceptLanguageEnum = exports.ActionsRemoveFromSegmentAcceptLanguageEnum = exports.ActionsAssignDialogAgentAcceptLanguageEnum = exports.ActionsAddToSegmentAcceptLanguageEnum = exports.ExportAcceptLanguageEnum = exports.ContactsApi = void 0;
exports.SingleOperationAcceptLanguageEnum = exports.SelectionsAcceptLanguageEnum = exports.SegmentsAcceptLanguageEnum = exports.SegmentOperationAcceptLanguageEnum = exports.SearchByDeliveryAcceptLanguageEnum = exports.SearchByAutomationAcceptLanguageEnum = exports.SearchAcceptLanguageEnum = exports.RefreshAcceptLanguageEnum = exports.MessagesAcceptLanguageEnum = exports.GetSubscriptionUtmTreeAcceptLanguageEnum = exports.GetSubscriptionUtmTreeChannelTypeEnum = exports.GetLandingFormsAcceptLanguageEnum = exports.GetContactsImportFileStatusAcceptLanguageEnum = exports.GetContactsImportFileErrorsAcceptLanguageEnum = exports.GetContactsAcceptLanguageEnum = exports.GetContactsViewEnum = exports.GetContactsSubscribedEnum = exports.GetContactsChannelTypeEnum = exports.GetConsentAcceptancesAcceptLanguageEnum = exports.GetByVariableSearchArrayNotEmptyAcceptLanguageEnum = exports.GetByVariableSearchArrayNotEmptyOrderEnum = exports.GetByVariableSearchArrayLengthEqualsAcceptLanguageEnum = exports.GetByVariableSearchArrayLengthEqualsOrderEnum = exports.GetByVariableSearchArrayLengthAtMostAcceptLanguageEnum = exports.GetByVariableSearchArrayLengthAtMostOrderEnum = exports.GetByVariableSearchArrayLengthAtLeastAcceptLanguageEnum = exports.GetByVariableSearchArrayLengthAtLeastOrderEnum = exports.GetByVariableSearchArrayEmptyAcceptLanguageEnum = exports.GetByVariableSearchArrayEmptyOrderEnum = exports.GetByVariableCountExistsAcceptLanguageEnum = exports.GetByVariableCountEqualsStringAcceptLanguageEnum = exports.GetByVariableCountEqualsNumberAcceptLanguageEnum = exports.GetByVariableCountEqualsNullAcceptLanguageEnum = exports.GetByVariableCountEqualsBooleanAcceptLanguageEnum = exports.GetByVariableCountArrayNotEmptyAcceptLanguageEnum = exports.GetByVariableCountArrayLengthEqualsAcceptLanguageEnum = exports.GetByVariableCountArrayLengthAtMostAcceptLanguageEnum = exports.GetByVariableCountArrayLengthAtLeastAcceptLanguageEnum = exports.GetByVariableCountArrayEmptyAcceptLanguageEnum = exports.GetBulkRecipientChannelScopeAcceptLanguageEnum = exports.GetBulkRecipientChannelScopeChannelTypeEnum = exports.GetAutomationOptionsAcceptLanguageEnum = exports.GetAutomationOptionsChannelTypeEnum = exports.GetAutomationOptionsTypeEnum = exports.ExportByDeliveryAcceptLanguageEnum = exports.DeleteSegmentsAcceptLanguageEnum = exports.ContactsImportTableSuggestAcceptLanguageEnum = exports.ContactsImportTableStartAcceptLanguageEnum = exports.ContactsImportTablePreviewAcceptLanguageEnum = exports.ContactsImportTableParseAcceptLanguageEnum = void 0;
exports.VerifySubscriptionAcceptLanguageEnum = exports.UpdateProfileAcceptLanguageEnum = exports.SingleOperationResultAcceptLanguageEnum = void 0;
const authorization_1 = require("../../authorization");
/* tslint:disable */
/* eslint-disable */
/**
 * Ai Senler API
 * Публичный API для внешних интеграций. Авторизация: API-ключ senler_sk_... или OAuth 2.0 Bearer-токен.
 *
 * The version of the OpenAPI document: 1.0
 *
 *
 * NOTE: This class is auto generated by OpenAPI Generator (https://openapi-generator.tech).
 * https://openapi-generator.tech
 * Do not edit the class manually.
 */
const runtime = __importStar(require("../runtime"));
const index_1 = require("../models/index");
/**
 *
 */
class ContactsApi extends runtime.BaseAPI {
    /**
     * Создать фоновую задачу для экспорта контактов в файл (TXT/CSV). Процесс выполняется асинхронно.
     * Экспортировать контактов
     */
    async _exportRaw(requestParameters, initOverrides) {
        if (requestParameters['createExportProcessDto'] == null) {
            throw new runtime.RequiredError('createExportProcessDto', 'Required parameter "createExportProcessDto" was null or undefined when calling _export().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/export`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.CreateExportProcessDtoToJSON)(requestParameters['createExportProcessDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ProcessResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Создать фоновую задачу для экспорта контактов в файл (TXT/CSV). Процесс выполняется асинхронно.
     * Экспортировать контактов
     */
    async _export(requestParameters, initOverrides) {
        const response = await this._exportRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Участие общее для всех каналов контакта. Можно добавить контакт без выбора канала, если есть право управления контактами хотя бы в одном действующем канале. По умолчанию вступление может запустить автоматизацию. Чтобы изменить только участие без запуска автоматизаций, передайте apply_segment_actions=false. Для назначения агента или ответа на подписку используйте метод с channelId. Возвращает карточку контакта, а при переданном request_id также action_result.
     * Добавить контакта в сегмент
     */
    async actionsAddToSegmentRaw(requestParameters, initOverrides) {
        if (requestParameters['contactId'] == null) {
            throw new runtime.RequiredError('contactId', 'Required parameter "contactId" was null or undefined when calling actionsAddToSegment().');
        }
        if (requestParameters['addContactToSegmentDto'] == null) {
            throw new runtime.RequiredError('addContactToSegmentDto', 'Required parameter "addContactToSegmentDto" was null or undefined when calling actionsAddToSegment().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/{contact_id}/actions/add-to-segment`.replace(`{${"contact_id"}}`, encodeURIComponent(String(requestParameters['contactId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.AddContactToSegmentDtoToJSON)(requestParameters['addContactToSegmentDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AddContactToSegmentResultDtoFromJSON)(jsonValue));
    }
    /**
     * Участие общее для всех каналов контакта. Можно добавить контакт без выбора канала, если есть право управления контактами хотя бы в одном действующем канале. По умолчанию вступление может запустить автоматизацию. Чтобы изменить только участие без запуска автоматизаций, передайте apply_segment_actions=false. Для назначения агента или ответа на подписку используйте метод с channelId. Возвращает карточку контакта, а при переданном request_id также action_result.
     * Добавить контакта в сегмент
     */
    async actionsAddToSegment(requestParameters, initOverrides) {
        const response = await this.actionsAddToSegmentRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Назначает активного агента в его свободную роль. Возвращает конфликт, если назначение невозможно.
     * Назначить агента в личный диалог контакта
     */
    async actionsAssignDialogAgentRaw(requestParameters, initOverrides) {
        if (requestParameters['contactId'] == null) {
            throw new runtime.RequiredError('contactId', 'Required parameter "contactId" was null or undefined when calling actionsAssignDialogAgent().');
        }
        if (requestParameters['assignContactDialogAgentDto'] == null) {
            throw new runtime.RequiredError('assignContactDialogAgentDto', 'Required parameter "assignContactDialogAgentDto" was null or undefined when calling actionsAssignDialogAgent().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/{contact_id}/actions/assign-dialog-agent`.replace(`{${"contact_id"}}`, encodeURIComponent(String(requestParameters['contactId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.AssignContactDialogAgentDtoToJSON)(requestParameters['assignContactDialogAgentDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ContactAgentReceiptDtoFromJSON)(jsonValue));
    }
    /**
     * Назначает активного агента в его свободную роль. Возвращает конфликт, если назначение невозможно.
     * Назначить агента в личный диалог контакта
     */
    async actionsAssignDialogAgent(requestParameters, initOverrides) {
        const response = await this.actionsAssignDialogAgentRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Чтобы удалить контакт из состава сегмента, передайте contact_id в пути и segment_id в теле запроса. Контакт остаётся в проекте. Достаточно права управления контактами в одном действующем канале контакта. Сегмент должен разрешать ручное изменение состава.
     * Убрать контакта из сегмента
     */
    async actionsRemoveFromSegmentRaw(requestParameters, initOverrides) {
        if (requestParameters['contactId'] == null) {
            throw new runtime.RequiredError('contactId', 'Required parameter "contactId" was null or undefined when calling actionsRemoveFromSegment().');
        }
        if (requestParameters['contactSegmentActionDto'] == null) {
            throw new runtime.RequiredError('contactSegmentActionDto', 'Required parameter "contactSegmentActionDto" was null or undefined when calling actionsRemoveFromSegment().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/{contact_id}/actions/remove-from-segment`.replace(`{${"contact_id"}}`, encodeURIComponent(String(requestParameters['contactId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.ContactSegmentActionDtoToJSON)(requestParameters['contactSegmentActionDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ContactResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Чтобы удалить контакт из состава сегмента, передайте contact_id в пути и segment_id в теле запроса. Контакт остаётся в проекте. Достаточно права управления контактами в одном действующем канале контакта. Сегмент должен разрешать ручное изменение состава.
     * Убрать контакта из сегмента
     */
    async actionsRemoveFromSegment(requestParameters, initOverrides) {
        const response = await this.actionsRemoveFromSegmentRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Повтор с тем же request_id для этого контакта и автоматизации возвращает состояние исходного запуска.
     * Запустить автоматизацию для контакта
     */
    async actionsStartAutomationRaw(requestParameters, initOverrides) {
        if (requestParameters['contactId'] == null) {
            throw new runtime.RequiredError('contactId', 'Required parameter "contactId" was null or undefined when calling actionsStartAutomation().');
        }
        if (requestParameters['startContactAutomationDto'] == null) {
            throw new runtime.RequiredError('startContactAutomationDto', 'Required parameter "startContactAutomationDto" was null or undefined when calling actionsStartAutomation().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/{contact_id}/actions/start-automation`.replace(`{${"contact_id"}}`, encodeURIComponent(String(requestParameters['contactId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.StartContactAutomationDtoToJSON)(requestParameters['startContactAutomationDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ContactAutomationReceiptDtoFromJSON)(jsonValue));
    }
    /**
     * Повтор с тем же request_id для этого контакта и автоматизации возвращает состояние исходного запуска.
     * Запустить автоматизацию для контакта
     */
    async actionsStartAutomation(requestParameters, initOverrides) {
        const response = await this.actionsStartAutomationRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Для выбора источника передайте UUID канала в channel_id. Если связь одна, достаточно ID контакта. Возвращает профиль контакта и список изменённых полей (updated_fields). По умолчанию доступно раз в час.
     * Обновить профиль и аватар контакта из канала
     */
    async actionsSyncProfileRaw(requestParameters, initOverrides) {
        if (requestParameters['contactId'] == null) {
            throw new runtime.RequiredError('contactId', 'Required parameter "contactId" was null or undefined when calling actionsSyncProfile().');
        }
        if (requestParameters['syncContactActionDto'] == null) {
            throw new runtime.RequiredError('syncContactActionDto', 'Required parameter "syncContactActionDto" was null or undefined when calling actionsSyncProfile().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/{contact_id}/actions/sync-profile`.replace(`{${"contact_id"}}`, encodeURIComponent(String(requestParameters['contactId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.SyncContactActionDtoToJSON)(requestParameters['syncContactActionDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.SyncContactProfileResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Для выбора источника передайте UUID канала в channel_id. Если связь одна, достаточно ID контакта. Возвращает профиль контакта и список изменённых полей (updated_fields). По умолчанию доступно раз в час.
     * Обновить профиль и аватар контакта из канала
     */
    async actionsSyncProfile(requestParameters, initOverrides) {
        const response = await this.actionsSyncProfileRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Требуется личное подтверждение и prepare_id. Повтор возвращает исходный процесс.
     * Подтвердить подготовленное действие в кабинете
     */
    async agentOperationRaw(requestParameters, initOverrides) {
        if (requestParameters['confirmBulkOperationDto'] == null) {
            throw new runtime.RequiredError('confirmBulkOperationDto', 'Required parameter "confirmBulkOperationDto" was null or undefined when calling agentOperation().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/agent-operation`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.ConfirmBulkOperationDtoToJSON)(requestParameters['confirmBulkOperationDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ProcessResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Требуется личное подтверждение и prepare_id. Повтор возвращает исходный процесс.
     * Подтвердить подготовленное действие в кабинете
     */
    async agentOperation(requestParameters, initOverrides) {
        const response = await this.agentOperationRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Требуется личное подтверждение и prepare_id. Повтор возвращает исходный процесс.
     * Подтвердить подготовленное действие в кабинете
     */
    async automationOperationRaw(requestParameters, initOverrides) {
        if (requestParameters['confirmBulkOperationDto'] == null) {
            throw new runtime.RequiredError('confirmBulkOperationDto', 'Required parameter "confirmBulkOperationDto" was null or undefined when calling automationOperation().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/automation-operation`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.ConfirmBulkOperationDtoToJSON)(requestParameters['confirmBulkOperationDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ProcessResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Требуется личное подтверждение и prepare_id. Повтор возвращает исходный процесс.
     * Подтвердить подготовленное действие в кабинете
     */
    async automationOperation(requestParameters, initOverrides) {
        const response = await this.automationOperationRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Требуется личное подтверждение и prepare_id. Повтор возвращает исходный процесс.
     * Подтвердить подготовленное действие в кабинете
     */
    async bulkConfirmRaw(requestParameters, initOverrides) {
        if (requestParameters['confirmBulkOperationDto'] == null) {
            throw new runtime.RequiredError('confirmBulkOperationDto', 'Required parameter "confirmBulkOperationDto" was null or undefined when calling bulkConfirm().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/bulk/confirm`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.ConfirmBulkOperationDtoToJSON)(requestParameters['confirmBulkOperationDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ProcessResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Требуется личное подтверждение и prepare_id. Повтор возвращает исходный процесс.
     * Подтвердить подготовленное действие в кабинете
     */
    async bulkConfirm(requestParameters, initOverrides) {
        const response = await this.bulkConfirmRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Повторяет обработку адресатов, для которых предыдущая операция не завершилась.
     * Повторить только незавершённых адресатов прежнего процесса
     */
    async bulkRetryRaw(requestParameters, initOverrides) {
        if (requestParameters['retryContactOperationDto'] == null) {
            throw new runtime.RequiredError('retryContactOperationDto', 'Required parameter "retryContactOperationDto" was null or undefined when calling bulkRetry().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/bulk/retry`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.RetryContactOperationDtoToJSON)(requestParameters['retryContactOperationDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ProcessResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Повторяет обработку адресатов, для которых предыдущая операция не завершилась.
     * Повторить только незавершённых адресатов прежнего процесса
     */
    async bulkRetry(requestParameters, initOverrides) {
        const response = await this.bulkRetryRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Сравнивает один JSON-элемент с учётом типа и возвращает только количество контактов.
     * Посчитать контактов, чей массив содержит элемент
     */
    async byVariableCountArrayContainsRaw(requestParameters, initOverrides) {
        if (requestParameters['countVariableContactsByArrayItemDto'] == null) {
            throw new runtime.RequiredError('countVariableContactsByArrayItemDto', 'Required parameter "countVariableContactsByArrayItemDto" was null or undefined when calling byVariableCountArrayContains().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/count/array/contains`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.CountVariableContactsByArrayItemDtoToJSON)(requestParameters['countVariableContactsByArrayItemDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.CountContactsByVariableResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Сравнивает один JSON-элемент с учётом типа и возвращает только количество контактов.
     * Посчитать контактов, чей массив содержит элемент
     */
    async byVariableCountArrayContains(requestParameters, initOverrides) {
        const response = await this.byVariableCountArrayContainsRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает количество контактов, массив которых содержит каждый переданный JSON-элемент.
     * Посчитать контактов, чей массив содержит все переданные элементы
     */
    async byVariableCountArrayContainsAllRaw(requestParameters, initOverrides) {
        if (requestParameters['countVariableContactsByArrayItemsDto'] == null) {
            throw new runtime.RequiredError('countVariableContactsByArrayItemsDto', 'Required parameter "countVariableContactsByArrayItemsDto" was null or undefined when calling byVariableCountArrayContainsAll().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/count/array/contains-all`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.CountVariableContactsByArrayItemsDtoToJSON)(requestParameters['countVariableContactsByArrayItemsDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.CountContactsByVariableResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает количество контактов, массив которых содержит каждый переданный JSON-элемент.
     * Посчитать контактов, чей массив содержит все переданные элементы
     */
    async byVariableCountArrayContainsAll(requestParameters, initOverrides) {
        const response = await this.byVariableCountArrayContainsAllRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает количество контактов, у которых найдено хотя бы одно JSON-совпадение.
     * Посчитать контактов, чей массив содержит любой переданный элемент
     */
    async byVariableCountArrayContainsAnyRaw(requestParameters, initOverrides) {
        if (requestParameters['countVariableContactsByArrayItemsDto'] == null) {
            throw new runtime.RequiredError('countVariableContactsByArrayItemsDto', 'Required parameter "countVariableContactsByArrayItemsDto" was null or undefined when calling byVariableCountArrayContainsAny().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/count/array/contains-any`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.CountVariableContactsByArrayItemsDtoToJSON)(requestParameters['countVariableContactsByArrayItemsDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.CountContactsByVariableResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает количество контактов, у которых найдено хотя бы одно JSON-совпадение.
     * Посчитать контактов, чей массив содержит любой переданный элемент
     */
    async byVariableCountArrayContainsAny(requestParameters, initOverrides) {
        const response = await this.byVariableCountArrayContainsAnyRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Проверяет элемент с учётом его JSON-типа. Для объектов используется полное глубокое совпадение.
     * Экспортировать контактов, чей массив содержит элемент
     */
    async byVariableExportArrayContainsRaw(requestParameters, initOverrides) {
        if (requestParameters['exportVariableContactsByArrayItemDto'] == null) {
            throw new runtime.RequiredError('exportVariableContactsByArrayItemDto', 'Required parameter "exportVariableContactsByArrayItemDto" was null or undefined when calling byVariableExportArrayContains().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/export/array/contains`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.ExportVariableContactsByArrayItemDtoToJSON)(requestParameters['exportVariableContactsByArrayItemDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ProcessResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Проверяет элемент с учётом его JSON-типа. Для объектов используется полное глубокое совпадение.
     * Экспортировать контактов, чей массив содержит элемент
     */
    async byVariableExportArrayContains(requestParameters, initOverrides) {
        const response = await this.byVariableExportArrayContainsRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Создаёт фоновый экспорт контактов, массив которых содержит все переданные элементы.
     * Экспортировать контактов, чей массив содержит все переданные элементы
     */
    async byVariableExportArrayContainsAllRaw(requestParameters, initOverrides) {
        if (requestParameters['exportVariableContactsByArrayItemsDto'] == null) {
            throw new runtime.RequiredError('exportVariableContactsByArrayItemsDto', 'Required parameter "exportVariableContactsByArrayItemsDto" was null or undefined when calling byVariableExportArrayContainsAll().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/export/array/contains-all`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.ExportVariableContactsByArrayItemsDtoToJSON)(requestParameters['exportVariableContactsByArrayItemsDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ProcessResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Создаёт фоновый экспорт контактов, массив которых содержит все переданные элементы.
     * Экспортировать контактов, чей массив содержит все переданные элементы
     */
    async byVariableExportArrayContainsAll(requestParameters, initOverrides) {
        const response = await this.byVariableExportArrayContainsAllRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Создаёт фоновый экспорт контактов с хотя бы одним совпавшим JSON-элементом.
     * Экспортировать контактов, чей массив содержит любой переданный элемент
     */
    async byVariableExportArrayContainsAnyRaw(requestParameters, initOverrides) {
        if (requestParameters['exportVariableContactsByArrayItemsDto'] == null) {
            throw new runtime.RequiredError('exportVariableContactsByArrayItemsDto', 'Required parameter "exportVariableContactsByArrayItemsDto" was null or undefined when calling byVariableExportArrayContainsAny().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/export/array/contains-any`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.ExportVariableContactsByArrayItemsDtoToJSON)(requestParameters['exportVariableContactsByArrayItemsDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ProcessResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Создаёт фоновый экспорт контактов с хотя бы одним совпавшим JSON-элементом.
     * Экспортировать контактов, чей массив содержит любой переданный элемент
     */
    async byVariableExportArrayContainsAny(requestParameters, initOverrides) {
        const response = await this.byVariableExportArrayContainsAnyRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Создаёт фоновый экспорт контактов с существующим пустым массивом.
     * Экспортировать контактов с пустым массивом
     */
    async byVariableExportArrayEmptyRaw(requestParameters, initOverrides) {
        if (requestParameters['exportVariableContactsDto'] == null) {
            throw new runtime.RequiredError('exportVariableContactsDto', 'Required parameter "exportVariableContactsDto" was null or undefined when calling byVariableExportArrayEmpty().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/export/array/empty`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.ExportVariableContactsDtoToJSON)(requestParameters['exportVariableContactsDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ProcessResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Создаёт фоновый экспорт контактов с существующим пустым массивом.
     * Экспортировать контактов с пустым массивом
     */
    async byVariableExportArrayEmpty(requestParameters, initOverrides) {
        const response = await this.byVariableExportArrayEmptyRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Создаёт фоновый экспорт контактов с длиной массива не меньше заданной.
     * Экспортировать контактов, чьи массивы не короче заданной длины
     */
    async byVariableExportArrayLengthAtLeastRaw(requestParameters, initOverrides) {
        if (requestParameters['exportVariableContactsByArrayLengthDto'] == null) {
            throw new runtime.RequiredError('exportVariableContactsByArrayLengthDto', 'Required parameter "exportVariableContactsByArrayLengthDto" was null or undefined when calling byVariableExportArrayLengthAtLeast().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/export/array/length-at-least`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.ExportVariableContactsByArrayLengthDtoToJSON)(requestParameters['exportVariableContactsByArrayLengthDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ProcessResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Создаёт фоновый экспорт контактов с длиной массива не меньше заданной.
     * Экспортировать контактов, чьи массивы не короче заданной длины
     */
    async byVariableExportArrayLengthAtLeast(requestParameters, initOverrides) {
        const response = await this.byVariableExportArrayLengthAtLeastRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Создаёт фоновый экспорт контактов с длиной массива не больше заданной.
     * Экспортировать контактов, чьи массивы не длиннее заданного значения
     */
    async byVariableExportArrayLengthAtMostRaw(requestParameters, initOverrides) {
        if (requestParameters['exportVariableContactsByArrayLengthDto'] == null) {
            throw new runtime.RequiredError('exportVariableContactsByArrayLengthDto', 'Required parameter "exportVariableContactsByArrayLengthDto" was null or undefined when calling byVariableExportArrayLengthAtMost().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/export/array/length-at-most`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.ExportVariableContactsByArrayLengthDtoToJSON)(requestParameters['exportVariableContactsByArrayLengthDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ProcessResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Создаёт фоновый экспорт контактов с длиной массива не больше заданной.
     * Экспортировать контактов, чьи массивы не длиннее заданного значения
     */
    async byVariableExportArrayLengthAtMost(requestParameters, initOverrides) {
        const response = await this.byVariableExportArrayLengthAtMostRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Создаёт фоновый экспорт контактов с точным количеством элементов массива.
     * Экспортировать контактов с массивом заданной длины
     */
    async byVariableExportArrayLengthEqualsRaw(requestParameters, initOverrides) {
        if (requestParameters['exportVariableContactsByArrayLengthDto'] == null) {
            throw new runtime.RequiredError('exportVariableContactsByArrayLengthDto', 'Required parameter "exportVariableContactsByArrayLengthDto" was null or undefined when calling byVariableExportArrayLengthEquals().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/export/array/length-equals`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.ExportVariableContactsByArrayLengthDtoToJSON)(requestParameters['exportVariableContactsByArrayLengthDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ProcessResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Создаёт фоновый экспорт контактов с точным количеством элементов массива.
     * Экспортировать контактов с массивом заданной длины
     */
    async byVariableExportArrayLengthEquals(requestParameters, initOverrides) {
        const response = await this.byVariableExportArrayLengthEqualsRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Создаёт фоновый экспорт контактов, у которых массив содержит элементы.
     * Экспортировать контактов с непустым массивом
     */
    async byVariableExportArrayNotEmptyRaw(requestParameters, initOverrides) {
        if (requestParameters['exportVariableContactsDto'] == null) {
            throw new runtime.RequiredError('exportVariableContactsDto', 'Required parameter "exportVariableContactsDto" was null or undefined when calling byVariableExportArrayNotEmpty().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/export/array/not-empty`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.ExportVariableContactsDtoToJSON)(requestParameters['exportVariableContactsDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ProcessResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Создаёт фоновый экспорт контактов, у которых массив содержит элементы.
     * Экспортировать контактов с непустым массивом
     */
    async byVariableExportArrayNotEmpty(requestParameters, initOverrides) {
        const response = await this.byVariableExportArrayNotEmptyRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Запускает фоновый экспорт контактов по значению переменной true или false. Возвращает ID процесса. После завершения по этому ID можно получить ссылку на файл экспорта.
     * Экспортировать контактов по логическому значению переменной
     */
    async byVariableExportEqualsBooleanRaw(requestParameters, initOverrides) {
        if (requestParameters['exportVariableContactsByBooleanDto'] == null) {
            throw new runtime.RequiredError('exportVariableContactsByBooleanDto', 'Required parameter "exportVariableContactsByBooleanDto" was null or undefined when calling byVariableExportEqualsBoolean().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/export/equals/boolean`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.ExportVariableContactsByBooleanDtoToJSON)(requestParameters['exportVariableContactsByBooleanDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ProcessResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Запускает фоновый экспорт контактов по значению переменной true или false. Возвращает ID процесса. После завершения по этому ID можно получить ссылку на файл экспорта.
     * Экспортировать контактов по логическому значению переменной
     */
    async byVariableExportEqualsBoolean(requestParameters, initOverrides) {
        const response = await this.byVariableExportEqualsBooleanRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Запускает фоновый экспорт контактов, у которых в переменной явно сохранено null. Возвращает ID процесса. После завершения по этому ID можно получить ссылку на файл экспорта.
     * Экспортировать контактов со значением переменной null
     */
    async byVariableExportEqualsNullRaw(requestParameters, initOverrides) {
        if (requestParameters['exportVariableContactsDto'] == null) {
            throw new runtime.RequiredError('exportVariableContactsDto', 'Required parameter "exportVariableContactsDto" was null or undefined when calling byVariableExportEqualsNull().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/export/equals/null`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.ExportVariableContactsDtoToJSON)(requestParameters['exportVariableContactsDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ProcessResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Запускает фоновый экспорт контактов, у которых в переменной явно сохранено null. Возвращает ID процесса. После завершения по этому ID можно получить ссылку на файл экспорта.
     * Экспортировать контактов со значением переменной null
     */
    async byVariableExportEqualsNull(requestParameters, initOverrides) {
        const response = await this.byVariableExportEqualsNullRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Запускает фоновый экспорт контактов, у которых переменная равна указанному числу. Возвращает ID процесса. После завершения по этому ID можно получить ссылку на файл экспорта.
     * Экспортировать контактов по числовому значению переменной
     */
    async byVariableExportEqualsNumberRaw(requestParameters, initOverrides) {
        if (requestParameters['exportVariableContactsByNumberDto'] == null) {
            throw new runtime.RequiredError('exportVariableContactsByNumberDto', 'Required parameter "exportVariableContactsByNumberDto" was null or undefined when calling byVariableExportEqualsNumber().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/export/equals/number`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.ExportVariableContactsByNumberDtoToJSON)(requestParameters['exportVariableContactsByNumberDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ProcessResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Запускает фоновый экспорт контактов, у которых переменная равна указанному числу. Возвращает ID процесса. После завершения по этому ID можно получить ссылку на файл экспорта.
     * Экспортировать контактов по числовому значению переменной
     */
    async byVariableExportEqualsNumber(requestParameters, initOverrides) {
        const response = await this.byVariableExportEqualsNumberRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Запускает фоновый экспорт контактов, у которых переменная равна указанной строке. Возвращает ID процесса. После завершения по этому ID можно получить ссылку на файл экспорта.
     * Экспортировать контактов по строковому значению переменной
     */
    async byVariableExportEqualsStringRaw(requestParameters, initOverrides) {
        if (requestParameters['exportVariableContactsByStringDto'] == null) {
            throw new runtime.RequiredError('exportVariableContactsByStringDto', 'Required parameter "exportVariableContactsByStringDto" was null or undefined when calling byVariableExportEqualsString().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/export/equals/string`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.ExportVariableContactsByStringDtoToJSON)(requestParameters['exportVariableContactsByStringDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ProcessResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Запускает фоновый экспорт контактов, у которых переменная равна указанной строке. Возвращает ID процесса. После завершения по этому ID можно получить ссылку на файл экспорта.
     * Экспортировать контактов по строковому значению переменной
     */
    async byVariableExportEqualsString(requestParameters, initOverrides) {
        const response = await this.byVariableExportEqualsStringRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Запускает фоновый экспорт контактов с заполненным значением переменной. Возвращает ID процесса. После завершения по этому ID можно получить ссылку на файл экспорта.
     * Экспортировать контактов, у которых существует переменная
     */
    async byVariableExportExistsRaw(requestParameters, initOverrides) {
        if (requestParameters['exportVariableContactsDto'] == null) {
            throw new runtime.RequiredError('exportVariableContactsDto', 'Required parameter "exportVariableContactsDto" was null or undefined when calling byVariableExportExists().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/export/exists`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.ExportVariableContactsDtoToJSON)(requestParameters['exportVariableContactsDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ProcessResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Запускает фоновый экспорт контактов с заполненным значением переменной. Возвращает ID процесса. После завершения по этому ID можно получить ссылку на файл экспорта.
     * Экспортировать контактов, у которых существует переменная
     */
    async byVariableExportExists(requestParameters, initOverrides) {
        const response = await this.byVariableExportExistsRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает страницу контактов с одним точным JSON-элементом в массиве.
     * Найти контактов, чей массив содержит элемент
     */
    async byVariableSearchArrayContainsRaw(requestParameters, initOverrides) {
        if (requestParameters['searchVariableContactsByArrayItemDto'] == null) {
            throw new runtime.RequiredError('searchVariableContactsByArrayItemDto', 'Required parameter "searchVariableContactsByArrayItemDto" was null or undefined when calling byVariableSearchArrayContains().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/search/array/contains`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.SearchVariableContactsByArrayItemDtoToJSON)(requestParameters['searchVariableContactsByArrayItemDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.SearchContactsByVariableResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает страницу контактов с одним точным JSON-элементом в массиве.
     * Найти контактов, чей массив содержит элемент
     */
    async byVariableSearchArrayContains(requestParameters, initOverrides) {
        const response = await this.byVariableSearchArrayContainsRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает страницу контактов, массив которых содержит каждый переданный JSON-элемент.
     * Найти контактов, чей массив содержит все переданные элементы
     */
    async byVariableSearchArrayContainsAllRaw(requestParameters, initOverrides) {
        if (requestParameters['searchVariableContactsByArrayItemsDto'] == null) {
            throw new runtime.RequiredError('searchVariableContactsByArrayItemsDto', 'Required parameter "searchVariableContactsByArrayItemsDto" was null or undefined when calling byVariableSearchArrayContainsAll().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/search/array/contains-all`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.SearchVariableContactsByArrayItemsDtoToJSON)(requestParameters['searchVariableContactsByArrayItemsDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.SearchContactsByVariableResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает страницу контактов, массив которых содержит каждый переданный JSON-элемент.
     * Найти контактов, чей массив содержит все переданные элементы
     */
    async byVariableSearchArrayContainsAll(requestParameters, initOverrides) {
        const response = await this.byVariableSearchArrayContainsAllRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает страницу контактов, у которых совпал хотя бы один переданный JSON-элемент.
     * Найти контактов, чей массив содержит любой переданный элемент
     */
    async byVariableSearchArrayContainsAnyRaw(requestParameters, initOverrides) {
        if (requestParameters['searchVariableContactsByArrayItemsDto'] == null) {
            throw new runtime.RequiredError('searchVariableContactsByArrayItemsDto', 'Required parameter "searchVariableContactsByArrayItemsDto" was null or undefined when calling byVariableSearchArrayContainsAny().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/search/array/contains-any`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.SearchVariableContactsByArrayItemsDtoToJSON)(requestParameters['searchVariableContactsByArrayItemsDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.SearchContactsByVariableResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает страницу контактов, у которых совпал хотя бы один переданный JSON-элемент.
     * Найти контактов, чей массив содержит любой переданный элемент
     */
    async byVariableSearchArrayContainsAny(requestParameters, initOverrides) {
        const response = await this.byVariableSearchArrayContainsAnyRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Выполняет одну типизированную операцию без универсального тела запроса.
     * Найти контактов по точному логическому значению переменной
     */
    async byVariableSearchEqualsBooleanRaw(requestParameters, initOverrides) {
        if (requestParameters['searchVariableContactsByBooleanDto'] == null) {
            throw new runtime.RequiredError('searchVariableContactsByBooleanDto', 'Required parameter "searchVariableContactsByBooleanDto" was null or undefined when calling byVariableSearchEqualsBoolean().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/search/equals/boolean`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.SearchVariableContactsByBooleanDtoToJSON)(requestParameters['searchVariableContactsByBooleanDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.SearchContactsByVariableResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Выполняет одну типизированную операцию без универсального тела запроса.
     * Найти контактов по точному логическому значению переменной
     */
    async byVariableSearchEqualsBoolean(requestParameters, initOverrides) {
        const response = await this.byVariableSearchEqualsBooleanRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает контактов с существующей записью переменной, в которой явно сохранено null.
     * Найти контактов, у которых явно сохранено null
     */
    async byVariableSearchEqualsNullRaw(requestParameters, initOverrides) {
        if (requestParameters['searchVariableContactsDto'] == null) {
            throw new runtime.RequiredError('searchVariableContactsDto', 'Required parameter "searchVariableContactsDto" was null or undefined when calling byVariableSearchEqualsNull().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/search/equals/null`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.SearchVariableContactsDtoToJSON)(requestParameters['searchVariableContactsDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.SearchContactsByVariableResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает контактов с существующей записью переменной, в которой явно сохранено null.
     * Найти контактов, у которых явно сохранено null
     */
    async byVariableSearchEqualsNull(requestParameters, initOverrides) {
        const response = await this.byVariableSearchEqualsNullRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Выполняет одну типизированную операцию без универсального тела запроса.
     * Найти контактов по точному числовому значению переменной
     */
    async byVariableSearchEqualsNumberRaw(requestParameters, initOverrides) {
        if (requestParameters['searchVariableContactsByNumberDto'] == null) {
            throw new runtime.RequiredError('searchVariableContactsByNumberDto', 'Required parameter "searchVariableContactsByNumberDto" was null or undefined when calling byVariableSearchEqualsNumber().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/search/equals/number`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.SearchVariableContactsByNumberDtoToJSON)(requestParameters['searchVariableContactsByNumberDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.SearchContactsByVariableResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Выполняет одну типизированную операцию без универсального тела запроса.
     * Найти контактов по точному числовому значению переменной
     */
    async byVariableSearchEqualsNumber(requestParameters, initOverrides) {
        const response = await this.byVariableSearchEqualsNumberRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Выполняет одну типизированную операцию без универсального тела запроса.
     * Найти контактов по точному строковому значению переменной
     */
    async byVariableSearchEqualsStringRaw(requestParameters, initOverrides) {
        if (requestParameters['searchVariableContactsByStringDto'] == null) {
            throw new runtime.RequiredError('searchVariableContactsByStringDto', 'Required parameter "searchVariableContactsByStringDto" was null or undefined when calling byVariableSearchEqualsString().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/search/equals/string`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.SearchVariableContactsByStringDtoToJSON)(requestParameters['searchVariableContactsByStringDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.SearchContactsByVariableResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Выполняет одну типизированную операцию без универсального тела запроса.
     * Найти контактов по точному строковому значению переменной
     */
    async byVariableSearchEqualsString(requestParameters, initOverrides) {
        const response = await this.byVariableSearchEqualsStringRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает контактов с заполненным значением переменной. Значения 0, false и пустая строка тоже считаются заданными.
     * Найти контактов, у которых задано значение переменной
     */
    async byVariableSearchExistsRaw(requestParameters, initOverrides) {
        if (requestParameters['searchVariableContactsDto'] == null) {
            throw new runtime.RequiredError('searchVariableContactsDto', 'Required parameter "searchVariableContactsDto" was null or undefined when calling byVariableSearchExists().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/search/exists`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.SearchVariableContactsDtoToJSON)(requestParameters['searchVariableContactsDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.SearchContactsByVariableResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает контактов с заполненным значением переменной. Значения 0, false и пустая строка тоже считаются заданными.
     * Найти контактов, у которых задано значение переменной
     */
    async byVariableSearchExists(requestParameters, initOverrides) {
        const response = await this.byVariableSearchExistsRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Считает контакты, подходящие под заданное условие, с учётом доступных каналов.
     * Количество контактов по условию переменной
     */
    async byVariableSelectionCountRaw(requestParameters, initOverrides) {
        if (requestParameters['contactVariableContactsSelectionDto'] == null) {
            throw new runtime.RequiredError('contactVariableContactsSelectionDto', 'Required parameter "contactVariableContactsSelectionDto" was null or undefined when calling byVariableSelectionCount().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/selection/count`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.ContactVariableContactsSelectionDtoToJSON)(requestParameters['contactVariableContactsSelectionDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.CountContactsByVariableResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Считает контакты, подходящие под заданное условие, с учётом доступных каналов.
     * Количество контактов по условию переменной
     */
    async byVariableSelectionCount(requestParameters, initOverrides) {
        const response = await this.byVariableSelectionCountRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Использует те же границы, оператор и доступные каналы, что поиск и подсчёт.
     * Экспортировать выборку по условию переменной
     */
    async byVariableSelectionExportRaw(requestParameters, initOverrides) {
        if (requestParameters['exportContactsByVariableDto'] == null) {
            throw new runtime.RequiredError('exportContactsByVariableDto', 'Required parameter "exportContactsByVariableDto" was null or undefined when calling byVariableSelectionExport().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/selection/export`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.ExportContactsByVariableDtoToJSON)(requestParameters['exportContactsByVariableDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ProcessResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Использует те же границы, оператор и доступные каналы, что поиск и подсчёт.
     * Экспортировать выборку по условию переменной
     */
    async byVariableSelectionExport(requestParameters, initOverrides) {
        const response = await this.byVariableSelectionExportRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Можно проверить условие для значения или найти контактов без значения переменной. Для operator=not_set подходят контакты без записи и с сохранённым null.
     * Найти контактов, у которых значение переменной не задано или соответствует условию
     */
    async byVariableSelectionSearchRaw(requestParameters, initOverrides) {
        if (requestParameters['searchContactsByVariableDto'] == null) {
            throw new runtime.RequiredError('searchContactsByVariableDto', 'Required parameter "searchContactsByVariableDto" was null or undefined when calling byVariableSelectionSearch().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/selection/search`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.SearchContactsByVariableDtoToJSON)(requestParameters['searchContactsByVariableDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.SearchContactsByVariableResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Можно проверить условие для значения или найти контактов без значения переменной. Для operator=not_set подходят контакты без записи и с сохранённым null.
     * Найти контактов, у которых значение переменной не задано или соответствует условию
     */
    async byVariableSelectionSearch(requestParameters, initOverrides) {
        const response = await this.byVariableSelectionSearchRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Участие общее для всех каналов контакта. Передайте contactId и channelId раздельно. Канал нужен, чтобы назначить агента или отправить ответ на подписку. При apply_segment_actions=false меняется только участие. Возвращает contact_id и channel_id, при наличии request_id также action_result.
     * Добавить в сегмент с выбором канала для агента и ответа на подписку
     */
    async channelsActionsAddToSegmentRaw(requestParameters, initOverrides) {
        if (requestParameters['contactId'] == null) {
            throw new runtime.RequiredError('contactId', 'Required parameter "contactId" was null or undefined when calling channelsActionsAddToSegment().');
        }
        if (requestParameters['channelId'] == null) {
            throw new runtime.RequiredError('channelId', 'Required parameter "channelId" was null or undefined when calling channelsActionsAddToSegment().');
        }
        if (requestParameters['addContactToSegmentDto'] == null) {
            throw new runtime.RequiredError('addContactToSegmentDto', 'Required parameter "addContactToSegmentDto" was null or undefined when calling channelsActionsAddToSegment().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/{contactId}/channels/{channelId}/actions/add-to-segment`.replace(`{${"contactId"}}`, encodeURIComponent(String(requestParameters['contactId']))).replace(`{${"channelId"}}`, encodeURIComponent(String(requestParameters['channelId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.AddContactToSegmentDtoToJSON)(requestParameters['addContactToSegmentDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ContactSegmentReceiptDtoFromJSON)(jsonValue));
    }
    /**
     * Участие общее для всех каналов контакта. Передайте contactId и channelId раздельно. Канал нужен, чтобы назначить агента или отправить ответ на подписку. При apply_segment_actions=false меняется только участие. Возвращает contact_id и channel_id, при наличии request_id также action_result.
     * Добавить в сегмент с выбором канала для агента и ответа на подписку
     */
    async channelsActionsAddToSegment(requestParameters, initOverrides) {
        const response = await this.channelsActionsAddToSegmentRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Назначает агента в диалог через указанную связь. Возвращает ID контакта и канала отдельно.
     * Назначить агента в диалог контакта в канале
     */
    async channelsActionsAssignDialogAgentRaw(requestParameters, initOverrides) {
        if (requestParameters['contactId'] == null) {
            throw new runtime.RequiredError('contactId', 'Required parameter "contactId" was null or undefined when calling channelsActionsAssignDialogAgent().');
        }
        if (requestParameters['channelId'] == null) {
            throw new runtime.RequiredError('channelId', 'Required parameter "channelId" was null or undefined when calling channelsActionsAssignDialogAgent().');
        }
        if (requestParameters['assignContactDialogAgentDto'] == null) {
            throw new runtime.RequiredError('assignContactDialogAgentDto', 'Required parameter "assignContactDialogAgentDto" was null or undefined when calling channelsActionsAssignDialogAgent().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/{contactId}/channels/{channelId}/actions/assign-dialog-agent`.replace(`{${"contactId"}}`, encodeURIComponent(String(requestParameters['contactId']))).replace(`{${"channelId"}}`, encodeURIComponent(String(requestParameters['channelId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.AssignContactDialogAgentDtoToJSON)(requestParameters['assignContactDialogAgentDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ContactAgentReceiptDtoFromJSON)(jsonValue));
    }
    /**
     * Назначает агента в диалог через указанную связь. Возвращает ID контакта и канала отдельно.
     * Назначить агента в диалог контакта в канале
     */
    async channelsActionsAssignDialogAgent(requestParameters, initOverrides) {
        const response = await this.channelsActionsAssignDialogAgentRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Запускает сценарий через выбранный канал. Возвращает ID контакта и канала отдельно.
     * Запустить автоматизацию для контакта в канале
     */
    async channelsActionsStartAutomationRaw(requestParameters, initOverrides) {
        if (requestParameters['contactId'] == null) {
            throw new runtime.RequiredError('contactId', 'Required parameter "contactId" was null or undefined when calling channelsActionsStartAutomation().');
        }
        if (requestParameters['channelId'] == null) {
            throw new runtime.RequiredError('channelId', 'Required parameter "channelId" was null or undefined when calling channelsActionsStartAutomation().');
        }
        if (requestParameters['startContactAutomationDto'] == null) {
            throw new runtime.RequiredError('startContactAutomationDto', 'Required parameter "startContactAutomationDto" was null or undefined when calling channelsActionsStartAutomation().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/{contactId}/channels/{channelId}/actions/start-automation`.replace(`{${"contactId"}}`, encodeURIComponent(String(requestParameters['contactId']))).replace(`{${"channelId"}}`, encodeURIComponent(String(requestParameters['channelId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.StartContactAutomationDtoToJSON)(requestParameters['startContactAutomationDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ContactAutomationReceiptDtoFromJSON)(jsonValue));
    }
    /**
     * Запускает сценарий через выбранный канал. Возвращает ID контакта и канала отдельно.
     * Запустить автоматизацию для контакта в канале
     */
    async channelsActionsStartAutomation(requestParameters, initOverrides) {
        const response = await this.channelsActionsStartAutomationRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Показывает, готова ли выборка контактов для массового действия. По prepare_id возвращает выбранное действие, аудиторию и число адресатов. При ready=false повторите вызов с тем же prepare_id для продолжения сбора. При ready=true поле total содержит окончательное число адресатов.
     * Проверить подготовку массового действия с контактами
     */
    async contactsBulkPreparationRaw(requestParameters, initOverrides) {
        if (requestParameters['confirmBulkOperationDto'] == null) {
            throw new runtime.RequiredError('confirmBulkOperationDto', 'Required parameter "confirmBulkOperationDto" was null or undefined when calling contactsBulkPreparation().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/bulk/preparation`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.ConfirmBulkOperationDtoToJSON)(requestParameters['confirmBulkOperationDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ContactBulkPreparationViewDtoFromJSON)(jsonValue));
    }
    /**
     * Показывает, готова ли выборка контактов для массового действия. По prepare_id возвращает выбранное действие, аудиторию и число адресатов. При ready=false повторите вызов с тем же prepare_id для продолжения сбора. При ready=true поле total содержит окончательное число адресатов.
     * Проверить подготовку массового действия с контактами
     */
    async contactsBulkPreparation(requestParameters, initOverrides) {
        const response = await this.contactsBulkPreparationRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * При изменении сегмента каждый контакт учитывается один раз. Дополнительные действия выполняются в одном выбранном канале. При обновлении профилей учитывается каждый подходящий канал контакта. При прямом назначении агента для каждого подходящего канала выбирается отдельный личный диалог. Если включён вызов агента и подходят два канала, один контакт может получить два ответа. Для автоматизации по умолчанию выбирается один канал на получателя даже при нескольких channel_ids. Чтобы выбрать все подходящие каналы, передайте action.automation.one_channel_per_recipient=false. Без повтора запуск в другом канале того же контакта может быть пропущен. Значение action.automation.repeat_active_automation=true разрешает повтор для всей выборки, включая ранее добавленных участников. Возвращает prepare_id и confirmation_path. Покажите пользователю путь для подтверждения в кабинете. До подтверждения действие не выполняется.
     * Подготовить массовое действие с контактами
     */
    async contactsBulkPrepareRaw(requestParameters, initOverrides) {
        if (requestParameters['prepareContactOperationDto'] == null) {
            throw new runtime.RequiredError('prepareContactOperationDto', 'Required parameter "prepareContactOperationDto" was null or undefined when calling contactsBulkPrepare().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/bulk/prepare`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.PrepareContactOperationDtoToJSON)(requestParameters['prepareContactOperationDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ContactBulkPreparationViewDtoFromJSON)(jsonValue));
    }
    /**
     * При изменении сегмента каждый контакт учитывается один раз. Дополнительные действия выполняются в одном выбранном канале. При обновлении профилей учитывается каждый подходящий канал контакта. При прямом назначении агента для каждого подходящего канала выбирается отдельный личный диалог. Если включён вызов агента и подходят два канала, один контакт может получить два ответа. Для автоматизации по умолчанию выбирается один канал на получателя даже при нескольких channel_ids. Чтобы выбрать все подходящие каналы, передайте action.automation.one_channel_per_recipient=false. Без повтора запуск в другом канале того же контакта может быть пропущен. Значение action.automation.repeat_active_automation=true разрешает повтор для всей выборки, включая ранее добавленных участников. Возвращает prepare_id и confirmation_path. Покажите пользователю путь для подтверждения в кабинете. До подтверждения действие не выполняется.
     * Подготовить массовое действие с контактами
     */
    async contactsBulkPrepare(requestParameters, initOverrides) {
        const response = await this.contactsBulkPrepareRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Загружает контакты в выбранный канал по списку external_user_ids с проверкой подписки. Для MAX нужны chatId, для VK и Telegram — userId. Возвращает ID фонового процесса.
     * Импортировать контактов по списку внешних ID
     */
    async contactsImportRaw(requestParameters, initOverrides) {
        if (requestParameters['createImportProcessDto'] == null) {
            throw new runtime.RequiredError('createImportProcessDto', 'Required parameter "createImportProcessDto" was null or undefined when calling contactsImport().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/import`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.CreateImportProcessDtoToJSON)(requestParameters['createImportProcessDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ProcessResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Загружает контакты в выбранный канал по списку external_user_ids с проверкой подписки. Для MAX нужны chatId, для VK и Telegram — userId. Возвращает ID фонового процесса.
     * Импортировать контактов по списку внешних ID
     */
    async contactsImport(requestParameters, initOverrides) {
        const response = await this.contactsImportRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * По source_id подтверждает загрузку файла с контактами, определяет кодировку и разделитель CSV, TSV или TXT. Возвращает до 50 примеров строк для настройки импорта.
     * Показать столбцы и первые строки загруженного файла
     */
    async contactsImportFileInspectRaw(requestParameters, initOverrides) {
        if (requestParameters['inspectContactFileDto'] == null) {
            throw new runtime.RequiredError('inspectContactFileDto', 'Required parameter "inspectContactFileDto" was null or undefined when calling contactsImportFileInspect().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/import/file/inspect`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.InspectContactFileDtoToJSON)(requestParameters['inspectContactFileDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ParsedContactTableDtoFromJSON)(jsonValue));
    }
    /**
     * По source_id подтверждает загрузку файла с контактами, определяет кодировку и разделитель CSV, TSV или TXT. Возвращает до 50 примеров строк для настройки импорта.
     * Показать столбцы и первые строки загруженного файла
     */
    async contactsImportFileInspect(requestParameters, initOverrides) {
        const response = await this.contactsImportFileInspectRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Проверяет файл перед импортом контактов. В фоне ищет дубликаты по всему загруженному файлу CSV, TSV или TXT и составляет план импорта. Возвращает process_id проверки. Для записи контактов нужен отдельный запуск.
     * Подготовить предпросмотр импорта контактов из файла
     */
    async contactsImportFilePreviewRaw(requestParameters, initOverrides) {
        if (requestParameters['prepareContactFileDto'] == null) {
            throw new runtime.RequiredError('prepareContactFileDto', 'Required parameter "prepareContactFileDto" was null or undefined when calling contactsImportFilePreview().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/import/file/preview`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.PrepareContactFileDtoToJSON)(requestParameters['prepareContactFileDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ContactFilePreviewStateDtoFromJSON)(jsonValue));
    }
    /**
     * Проверяет файл перед импортом контактов. В фоне ищет дубликаты по всему загруженному файлу CSV, TSV или TXT и составляет план импорта. Возвращает process_id проверки. Для записи контактов нужен отдельный запуск.
     * Подготовить предпросмотр импорта контактов из файла
     */
    async contactsImportFilePreview(requestParameters, initOverrides) {
        const response = await this.contactsImportFilePreviewRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Укажите process_id прерванного импорта. Запись контактов возобновится с последней сохранённой порции, пока файл доступен. Уже применённые изменения не повторяются.
     * Продолжить импорт контактов из файла после сбоя
     */
    async contactsImportFileResumeRaw(requestParameters, initOverrides) {
        if (requestParameters['contactFileJobReferenceDto'] == null) {
            throw new runtime.RequiredError('contactFileJobReferenceDto', 'Required parameter "contactFileJobReferenceDto" was null or undefined when calling contactsImportFileResume().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/import/file/resume`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.ContactFileJobReferenceDtoToJSON)(requestParameters['contactFileJobReferenceDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ProcessResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Укажите process_id прерванного импорта. Запись контактов возобновится с последней сохранённой порции, пока файл доступен. Уже применённые изменения не повторяются.
     * Продолжить импорт контактов из файла после сбоя
     */
    async contactsImportFileResume(requestParameters, initOverrides) {
        const response = await this.contactsImportFileResumeRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Передайте process_id проверки, чтобы продолжить подготовку предпросмотра импорта контактов. Пока файл доступен, проверка продолжится с сохранённой позиции. Найденные дубликаты сохраняются.
     * Возобновить подготовку и проверку файла после сбоя
     */
    async contactsImportFileRetryRaw(requestParameters, initOverrides) {
        if (requestParameters['contactFileJobReferenceDto'] == null) {
            throw new runtime.RequiredError('contactFileJobReferenceDto', 'Required parameter "contactFileJobReferenceDto" was null or undefined when calling contactsImportFileRetry().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/import/file/retry`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.ContactFileJobReferenceDtoToJSON)(requestParameters['contactFileJobReferenceDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ContactFilePreviewStateDtoFromJSON)(jsonValue));
    }
    /**
     * Передайте process_id проверки, чтобы продолжить подготовку предпросмотра импорта контактов. Пока файл доступен, проверка продолжится с сохранённой позиции. Найденные дубликаты сохраняются.
     * Возобновить подготовку и проверку файла после сбоя
     */
    async contactsImportFileRetry(requestParameters, initOverrides) {
        const response = await this.contactsImportFileRetryRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * После проверки файла запускает запись контактов и переменных с сохранением прогресса. Передайте process_id проверки и fingerprint из предпросмотра. Пропуск ошибочных строк требует skip_invalid=true. Новые правки операторов сохраняются. Разрешение на сообщения не выдаётся.
     * Запустить подтверждённый импорт контактов из файла
     */
    async contactsImportFileStartRaw(requestParameters, initOverrides) {
        if (requestParameters['startContactFileDto'] == null) {
            throw new runtime.RequiredError('startContactFileDto', 'Required parameter "startContactFileDto" was null or undefined when calling contactsImportFileStart().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/import/file/start`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.StartContactFileDtoToJSON)(requestParameters['startContactFileDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ProcessResponseDtoFromJSON)(jsonValue));
    }
    /**
     * После проверки файла запускает запись контактов и переменных с сохранением прогресса. Передайте process_id проверки и fingerprint из предпросмотра. Пропуск ошибочных строк требует skip_invalid=true. Новые правки операторов сохраняются. Разрешение на сообщения не выдаётся.
     * Запустить подтверждённый импорт контактов из файла
     */
    async contactsImportFileStart(requestParameters, initOverrides) {
        const response = await this.contactsImportFileStartRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает source_id и ссылку upload_url для импорта контактов из CSV, TSV или TXT до 2 ГиБ. Загрузите файл по ссылке методом PUT в течение часа. Файл доступен для импорта семь дней.
     * Получить ссылку для загрузки файла с контактами
     */
    async contactsImportFileUploadRaw(requestParameters, initOverrides) {
        if (requestParameters['createContactFileDto'] == null) {
            throw new runtime.RequiredError('createContactFileDto', 'Required parameter "createContactFileDto" was null or undefined when calling contactsImportFileUpload().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/import/file/upload`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.CreateContactFileDtoToJSON)(requestParameters['createContactFileDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ContactFileUploadDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает source_id и ссылку upload_url для импорта контактов из CSV, TSV или TXT до 2 ГиБ. Загрузите файл по ссылке методом PUT в течение часа. Файл доступен для импорта семь дней.
     * Получить ссылку для загрузки файла с контактами
     */
    async contactsImportFileUpload(requestParameters, initOverrides) {
        const response = await this.contactsImportFileUploadRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Принимает небольшую таблицу до 10 МиБ, 10 000 строк и 64 столбцов. Определяет кодировку и разделитель, сохраняет текстовые ID. Контакты не изменяются. Для больших баз используйте загрузку файла импорта.
     * Прочитать небольшую таблицу CSV, TSV или TXT
     */
    async contactsImportTableParseRaw(requestParameters, initOverrides) {
        if (requestParameters['parseContactTableDto'] == null) {
            throw new runtime.RequiredError('parseContactTableDto', 'Required parameter "parseContactTableDto" was null or undefined when calling contactsImportTableParse().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/import/table/parse`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.ParseContactTableDtoToJSON)(requestParameters['parseContactTableDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ParsedContactTableDtoFromJSON)(jsonValue));
    }
    /**
     * Принимает небольшую таблицу до 10 МиБ, 10 000 строк и 64 столбцов. Определяет кодировку и разделитель, сохраняет текстовые ID. Контакты не изменяются. Для больших баз используйте загрузку файла импорта.
     * Прочитать небольшую таблицу CSV, TSV или TXT
     */
    async contactsImportTableParse(requestParameters, initOverrides) {
        const response = await this.contactsImportTableParseRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Проверяет таблицу, дубликаты и значения, сравнивает план с контактами выбранного канала. Изменения не сохраняются. Для запуска передайте контрольную сумму предпросмотра.
     * Проверить строки таблицы и подготовить предпросмотр
     */
    async contactsImportTablePreviewRaw(requestParameters, initOverrides) {
        if (requestParameters['previewContactTableDto'] == null) {
            throw new runtime.RequiredError('previewContactTableDto', 'Required parameter "previewContactTableDto" was null or undefined when calling contactsImportTablePreview().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/import/table/preview`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.PreviewContactTableDtoToJSON)(requestParameters['previewContactTableDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ContactTablePreviewDtoFromJSON)(jsonValue));
    }
    /**
     * Проверяет таблицу, дубликаты и значения, сравнивает план с контактами выбранного канала. Изменения не сохраняются. Для запуска передайте контрольную сумму предпросмотра.
     * Проверить строки таблицы и подготовить предпросмотр
     */
    async contactsImportTablePreview(requestParameters, initOverrides) {
        const response = await this.contactsImportTablePreviewRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Проверяет предпросмотр и явное согласие пропустить ошибки. Фоновый процесс сохраняет контакты, типизированные переменные и прогресс порциями. Пустые ячейки не стирают данные, автоматизации не запускаются, известный статус подписки и чёрный список сохраняются.
     * Запустить подтверждённый импорт таблицы
     */
    async contactsImportTableStartRaw(requestParameters, initOverrides) {
        if (requestParameters['startContactTableDto'] == null) {
            throw new runtime.RequiredError('startContactTableDto', 'Required parameter "startContactTableDto" was null or undefined when calling contactsImportTableStart().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/import/table/start`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.StartContactTableDtoToJSON)(requestParameters['startContactTableDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ProcessResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Проверяет предпросмотр и явное согласие пропустить ошибки. Фоновый процесс сохраняет контакты, типизированные переменные и прогресс порциями. Пустые ячейки не стирают данные, автоматизации не запускаются, известный статус подписки и чёрный список сохраняются.
     * Запустить подтверждённый импорт таблицы
     */
    async contactsImportTableStart(requestParameters, initOverrides) {
        const response = await this.contactsImportTableStartRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Определяет заголовки первой строки и назначение столбцов по небольшой выборке с маскированными значениями. Поддерживает автоматический и явный выбор наличия заголовков. GPT Luna возвращает редактируемые предложения; при недоступности модели остаётся ручной выбор.
     * Предложить сопоставление столбцов с GPT Luna
     */
    async contactsImportTableSuggestRaw(requestParameters, initOverrides) {
        if (requestParameters['suggestContactTableDto'] == null) {
            throw new runtime.RequiredError('suggestContactTableDto', 'Required parameter "suggestContactTableDto" was null or undefined when calling contactsImportTableSuggest().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/import/table/suggest`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.SuggestContactTableDtoToJSON)(requestParameters['suggestContactTableDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.SuggestedContactTableDtoFromJSON)(jsonValue));
    }
    /**
     * Определяет заголовки первой строки и назначение столбцов по небольшой выборке с маскированными значениями. Поддерживает автоматический и явный выбор наличия заголовков. GPT Luna возвращает редактируемые предложения; при недоступности модели остаётся ручной выбор.
     * Предложить сопоставление столбцов с GPT Luna
     */
    async contactsImportTableSuggest(requestParameters, initOverrides) {
        const response = await this.contactsImportTableSuggestRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * По contact_id и segmentId исключает одного участника из сегмента. Контакт остаётся в проекте. Достаточно права управления контактами в одном действующем канале контакта. Сегмент должен быть из того же проекта и разрешать ручное изменение состава.
     * Убрать контакт из сегмента по ID контакта
     */
    async deleteSegmentsRaw(requestParameters, initOverrides) {
        if (requestParameters['contactId'] == null) {
            throw new runtime.RequiredError('contactId', 'Required parameter "contactId" was null or undefined when calling deleteSegments().');
        }
        if (requestParameters['segmentId'] == null) {
            throw new runtime.RequiredError('segmentId', 'Required parameter "segmentId" was null or undefined when calling deleteSegments().');
        }
        const queryParameters = {};
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/{contact_id}/segments/{segmentId}`.replace(`{${"contact_id"}}`, encodeURIComponent(String(requestParameters['contactId']))).replace(`{${"segmentId"}}`, encodeURIComponent(String(requestParameters['segmentId']))),
            method: 'DELETE',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ContactResponseDtoFromJSON)(jsonValue));
    }
    /**
     * По contact_id и segmentId исключает одного участника из сегмента. Контакт остаётся в проекте. Достаточно права управления контактами в одном действующем канале контакта. Сегмент должен быть из того же проекта и разрешать ручное изменение состава.
     * Убрать контакт из сегмента по ID контакта
     */
    async deleteSegments(requestParameters, initOverrides) {
        const response = await this.deleteSegmentsRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Выгружает в файл список контактов конкретного запуска рассылки по run_id. Можно отобрать адресатов по каналу, контакту и результату отправки. Выберите формат CSV или TXT. Сразу возвращает ID фонового процесса экспорта.
     * Экспортировать получателей запуска рассылки в файл
     */
    async exportByDeliveryRaw(requestParameters, initOverrides) {
        if (requestParameters['exportContactsByDeliveryDto'] == null) {
            throw new runtime.RequiredError('exportContactsByDeliveryDto', 'Required parameter "exportContactsByDeliveryDto" was null or undefined when calling exportByDelivery().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/export/by-delivery`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.ExportContactsByDeliveryDtoToJSON)(requestParameters['exportContactsByDeliveryDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ProcessResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Выгружает в файл список контактов конкретного запуска рассылки по run_id. Можно отобрать адресатов по каналу, контакту и результату отправки. Выберите формат CSV или TXT. Сразу возвращает ID фонового процесса экспорта.
     * Экспортировать получателей запуска рассылки в файл
     */
    async exportByDelivery(requestParameters, initOverrides) {
        const response = await this.exportByDeliveryRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает только метаданные активных контекстных автоматизаций проекта, принимающих новые запуски.
     * Выбрать опубликованную автоматизацию для запуска контактов
     */
    async getAutomationOptionsRaw(requestParameters, initOverrides) {
        if (requestParameters['projectId'] == null) {
            throw new runtime.RequiredError('projectId', 'Required parameter "projectId" was null or undefined when calling getAutomationOptions().');
        }
        const queryParameters = {};
        if (requestParameters['projectId'] != null) {
            queryParameters['project_id'] = requestParameters['projectId'];
        }
        if (requestParameters['limit'] != null) {
            queryParameters['limit'] = requestParameters['limit'];
        }
        if (requestParameters['cursor'] != null) {
            queryParameters['cursor'] = requestParameters['cursor'];
        }
        if (requestParameters['search'] != null) {
            queryParameters['search'] = requestParameters['search'];
        }
        if (requestParameters['ids'] != null) {
            queryParameters['ids'] = requestParameters['ids'];
        }
        if (requestParameters['type'] != null) {
            queryParameters['type'] = requestParameters['type'];
        }
        if (requestParameters['publishedOnly'] != null) {
            queryParameters['published_only'] = requestParameters['publishedOnly'];
        }
        if (requestParameters['runnableOnly'] != null) {
            queryParameters['runnable_only'] = requestParameters['runnableOnly'];
        }
        if (requestParameters['channelType'] != null) {
            queryParameters['channel_type'] = requestParameters['channelType'];
        }
        if (requestParameters['excludeId'] != null) {
            queryParameters['exclude_id'] = requestParameters['excludeId'];
        }
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/automation-options`,
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationOptionsResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает только метаданные активных контекстных автоматизаций проекта, принимающих новые запуски.
     * Выбрать опубликованную автоматизацию для запуска контактов
     */
    async getAutomationOptions(requestParameters, initOverrides) {
        const response = await this.getAutomationOptionsRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Проверяет доступные пользователю каналы проекта для выбора одного канала на человека.
     * Проверить, доступен ли выбор одного канала на получателя
     */
    async getBulkRecipientChannelScopeRaw(requestParameters, initOverrides) {
        if (requestParameters['projectId'] == null) {
            throw new runtime.RequiredError('projectId', 'Required parameter "projectId" was null or undefined when calling getBulkRecipientChannelScope().');
        }
        const queryParameters = {};
        if (requestParameters['projectId'] != null) {
            queryParameters['project_id'] = requestParameters['projectId'];
        }
        if (requestParameters['channelType'] != null) {
            queryParameters['channel_type'] = requestParameters['channelType'];
        }
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/bulk/recipient-channel-scope`,
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ContactRecipientChannelScopeDtoFromJSON)(jsonValue));
    }
    /**
     * Проверяет доступные пользователю каналы проекта для выбора одного канала на человека.
     * Проверить, доступен ли выбор одного канала на получателя
     */
    async getBulkRecipientChannelScope(requestParameters, initOverrides) {
        const response = await this.getBulkRecipientChannelScopeRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает количество контактов, у которых переменная существует и содержит пустой массив.
     * Посчитать контактов с пустым массивом
     */
    async getByVariableCountArrayEmptyRaw(requestParameters, initOverrides) {
        if (requestParameters['projectId'] == null) {
            throw new runtime.RequiredError('projectId', 'Required parameter "projectId" was null or undefined when calling getByVariableCountArrayEmpty().');
        }
        if (requestParameters['variableName'] == null) {
            throw new runtime.RequiredError('variableName', 'Required parameter "variableName" was null or undefined when calling getByVariableCountArrayEmpty().');
        }
        const queryParameters = {};
        if (requestParameters['projectId'] != null) {
            queryParameters['project_id'] = requestParameters['projectId'];
        }
        if (requestParameters['channelIds'] != null) {
            queryParameters['channel_ids'] = requestParameters['channelIds'];
        }
        if (requestParameters['contactId'] != null) {
            queryParameters['contact_id'] = requestParameters['contactId'];
        }
        if (requestParameters['variableName'] != null) {
            queryParameters['variable_name'] = requestParameters['variableName'];
        }
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/count/array/empty`,
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.CountContactsByVariableResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает количество контактов, у которых переменная существует и содержит пустой массив.
     * Посчитать контактов с пустым массивом
     */
    async getByVariableCountArrayEmpty(requestParameters, initOverrides) {
        const response = await this.getByVariableCountArrayEmptyRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает количество контактов с длиной массива больше либо равной заданной.
     * Посчитать контактов, чьи массивы не короче заданной длины
     */
    async getByVariableCountArrayLengthAtLeastRaw(requestParameters, initOverrides) {
        if (requestParameters['projectId'] == null) {
            throw new runtime.RequiredError('projectId', 'Required parameter "projectId" was null or undefined when calling getByVariableCountArrayLengthAtLeast().');
        }
        if (requestParameters['variableName'] == null) {
            throw new runtime.RequiredError('variableName', 'Required parameter "variableName" was null or undefined when calling getByVariableCountArrayLengthAtLeast().');
        }
        if (requestParameters['length'] == null) {
            throw new runtime.RequiredError('length', 'Required parameter "length" was null or undefined when calling getByVariableCountArrayLengthAtLeast().');
        }
        const queryParameters = {};
        if (requestParameters['projectId'] != null) {
            queryParameters['project_id'] = requestParameters['projectId'];
        }
        if (requestParameters['channelIds'] != null) {
            queryParameters['channel_ids'] = requestParameters['channelIds'];
        }
        if (requestParameters['contactId'] != null) {
            queryParameters['contact_id'] = requestParameters['contactId'];
        }
        if (requestParameters['variableName'] != null) {
            queryParameters['variable_name'] = requestParameters['variableName'];
        }
        if (requestParameters['length'] != null) {
            queryParameters['length'] = requestParameters['length'];
        }
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/count/array/length-at-least`,
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.CountContactsByVariableResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает количество контактов с длиной массива больше либо равной заданной.
     * Посчитать контактов, чьи массивы не короче заданной длины
     */
    async getByVariableCountArrayLengthAtLeast(requestParameters, initOverrides) {
        const response = await this.getByVariableCountArrayLengthAtLeastRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает количество контактов с длиной массива меньше либо равной заданной.
     * Посчитать контактов, чьи массивы не длиннее заданного значения
     */
    async getByVariableCountArrayLengthAtMostRaw(requestParameters, initOverrides) {
        if (requestParameters['projectId'] == null) {
            throw new runtime.RequiredError('projectId', 'Required parameter "projectId" was null or undefined when calling getByVariableCountArrayLengthAtMost().');
        }
        if (requestParameters['variableName'] == null) {
            throw new runtime.RequiredError('variableName', 'Required parameter "variableName" was null or undefined when calling getByVariableCountArrayLengthAtMost().');
        }
        if (requestParameters['length'] == null) {
            throw new runtime.RequiredError('length', 'Required parameter "length" was null or undefined when calling getByVariableCountArrayLengthAtMost().');
        }
        const queryParameters = {};
        if (requestParameters['projectId'] != null) {
            queryParameters['project_id'] = requestParameters['projectId'];
        }
        if (requestParameters['channelIds'] != null) {
            queryParameters['channel_ids'] = requestParameters['channelIds'];
        }
        if (requestParameters['contactId'] != null) {
            queryParameters['contact_id'] = requestParameters['contactId'];
        }
        if (requestParameters['variableName'] != null) {
            queryParameters['variable_name'] = requestParameters['variableName'];
        }
        if (requestParameters['length'] != null) {
            queryParameters['length'] = requestParameters['length'];
        }
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/count/array/length-at-most`,
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.CountContactsByVariableResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает количество контактов с длиной массива меньше либо равной заданной.
     * Посчитать контактов, чьи массивы не длиннее заданного значения
     */
    async getByVariableCountArrayLengthAtMost(requestParameters, initOverrides) {
        const response = await this.getByVariableCountArrayLengthAtMostRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Сравнивает сохранённую длину массива с точным целым значением.
     * Посчитать контактов с массивом заданной длины
     */
    async getByVariableCountArrayLengthEqualsRaw(requestParameters, initOverrides) {
        if (requestParameters['projectId'] == null) {
            throw new runtime.RequiredError('projectId', 'Required parameter "projectId" was null or undefined when calling getByVariableCountArrayLengthEquals().');
        }
        if (requestParameters['variableName'] == null) {
            throw new runtime.RequiredError('variableName', 'Required parameter "variableName" was null or undefined when calling getByVariableCountArrayLengthEquals().');
        }
        if (requestParameters['length'] == null) {
            throw new runtime.RequiredError('length', 'Required parameter "length" was null or undefined when calling getByVariableCountArrayLengthEquals().');
        }
        const queryParameters = {};
        if (requestParameters['projectId'] != null) {
            queryParameters['project_id'] = requestParameters['projectId'];
        }
        if (requestParameters['channelIds'] != null) {
            queryParameters['channel_ids'] = requestParameters['channelIds'];
        }
        if (requestParameters['contactId'] != null) {
            queryParameters['contact_id'] = requestParameters['contactId'];
        }
        if (requestParameters['variableName'] != null) {
            queryParameters['variable_name'] = requestParameters['variableName'];
        }
        if (requestParameters['length'] != null) {
            queryParameters['length'] = requestParameters['length'];
        }
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/count/array/length-equals`,
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.CountContactsByVariableResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Сравнивает сохранённую длину массива с точным целым значением.
     * Посчитать контактов с массивом заданной длины
     */
    async getByVariableCountArrayLengthEquals(requestParameters, initOverrides) {
        const response = await this.getByVariableCountArrayLengthEqualsRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает количество контактов, у которых массив содержит хотя бы один элемент.
     * Посчитать контактов с непустым массивом
     */
    async getByVariableCountArrayNotEmptyRaw(requestParameters, initOverrides) {
        if (requestParameters['projectId'] == null) {
            throw new runtime.RequiredError('projectId', 'Required parameter "projectId" was null or undefined when calling getByVariableCountArrayNotEmpty().');
        }
        if (requestParameters['variableName'] == null) {
            throw new runtime.RequiredError('variableName', 'Required parameter "variableName" was null or undefined when calling getByVariableCountArrayNotEmpty().');
        }
        const queryParameters = {};
        if (requestParameters['projectId'] != null) {
            queryParameters['project_id'] = requestParameters['projectId'];
        }
        if (requestParameters['channelIds'] != null) {
            queryParameters['channel_ids'] = requestParameters['channelIds'];
        }
        if (requestParameters['contactId'] != null) {
            queryParameters['contact_id'] = requestParameters['contactId'];
        }
        if (requestParameters['variableName'] != null) {
            queryParameters['variable_name'] = requestParameters['variableName'];
        }
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/count/array/not-empty`,
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.CountContactsByVariableResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает количество контактов, у которых массив содержит хотя бы один элемент.
     * Посчитать контактов с непустым массивом
     */
    async getByVariableCountArrayNotEmpty(requestParameters, initOverrides) {
        const response = await this.getByVariableCountArrayNotEmptyRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает только общее количество контактов, у которых логическая переменная точно равна переданному значению.
     * Посчитать контактов по точному логическому значению переменной
     */
    async getByVariableCountEqualsBooleanRaw(requestParameters, initOverrides) {
        if (requestParameters['projectId'] == null) {
            throw new runtime.RequiredError('projectId', 'Required parameter "projectId" was null or undefined when calling getByVariableCountEqualsBoolean().');
        }
        if (requestParameters['variableName'] == null) {
            throw new runtime.RequiredError('variableName', 'Required parameter "variableName" was null or undefined when calling getByVariableCountEqualsBoolean().');
        }
        if (requestParameters['value'] == null) {
            throw new runtime.RequiredError('value', 'Required parameter "value" was null or undefined when calling getByVariableCountEqualsBoolean().');
        }
        const queryParameters = {};
        if (requestParameters['projectId'] != null) {
            queryParameters['project_id'] = requestParameters['projectId'];
        }
        if (requestParameters['channelIds'] != null) {
            queryParameters['channel_ids'] = requestParameters['channelIds'];
        }
        if (requestParameters['contactId'] != null) {
            queryParameters['contact_id'] = requestParameters['contactId'];
        }
        if (requestParameters['variableName'] != null) {
            queryParameters['variable_name'] = requestParameters['variableName'];
        }
        if (requestParameters['value'] != null) {
            queryParameters['value'] = requestParameters['value'];
        }
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/count/equals/boolean`,
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.CountContactsByVariableResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает только общее количество контактов, у которых логическая переменная точно равна переданному значению.
     * Посчитать контактов по точному логическому значению переменной
     */
    async getByVariableCountEqualsBoolean(requestParameters, initOverrides) {
        const response = await this.getByVariableCountEqualsBooleanRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает только общее количество контактов, у которых переменная существует и содержит явное значение null.
     * Посчитать контактов, у которых значение переменной равно null
     */
    async getByVariableCountEqualsNullRaw(requestParameters, initOverrides) {
        if (requestParameters['projectId'] == null) {
            throw new runtime.RequiredError('projectId', 'Required parameter "projectId" was null or undefined when calling getByVariableCountEqualsNull().');
        }
        if (requestParameters['variableName'] == null) {
            throw new runtime.RequiredError('variableName', 'Required parameter "variableName" was null or undefined when calling getByVariableCountEqualsNull().');
        }
        const queryParameters = {};
        if (requestParameters['projectId'] != null) {
            queryParameters['project_id'] = requestParameters['projectId'];
        }
        if (requestParameters['channelIds'] != null) {
            queryParameters['channel_ids'] = requestParameters['channelIds'];
        }
        if (requestParameters['contactId'] != null) {
            queryParameters['contact_id'] = requestParameters['contactId'];
        }
        if (requestParameters['variableName'] != null) {
            queryParameters['variable_name'] = requestParameters['variableName'];
        }
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/count/equals/null`,
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.CountContactsByVariableResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает только общее количество контактов, у которых переменная существует и содержит явное значение null.
     * Посчитать контактов, у которых значение переменной равно null
     */
    async getByVariableCountEqualsNull(requestParameters, initOverrides) {
        const response = await this.getByVariableCountEqualsNullRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает только общее количество контактов, у которых числовая переменная точно равна переданному значению.
     * Посчитать контактов по точному числовому значению переменной
     */
    async getByVariableCountEqualsNumberRaw(requestParameters, initOverrides) {
        if (requestParameters['projectId'] == null) {
            throw new runtime.RequiredError('projectId', 'Required parameter "projectId" was null or undefined when calling getByVariableCountEqualsNumber().');
        }
        if (requestParameters['variableName'] == null) {
            throw new runtime.RequiredError('variableName', 'Required parameter "variableName" was null or undefined when calling getByVariableCountEqualsNumber().');
        }
        if (requestParameters['value'] == null) {
            throw new runtime.RequiredError('value', 'Required parameter "value" was null or undefined when calling getByVariableCountEqualsNumber().');
        }
        const queryParameters = {};
        if (requestParameters['projectId'] != null) {
            queryParameters['project_id'] = requestParameters['projectId'];
        }
        if (requestParameters['channelIds'] != null) {
            queryParameters['channel_ids'] = requestParameters['channelIds'];
        }
        if (requestParameters['contactId'] != null) {
            queryParameters['contact_id'] = requestParameters['contactId'];
        }
        if (requestParameters['variableName'] != null) {
            queryParameters['variable_name'] = requestParameters['variableName'];
        }
        if (requestParameters['value'] != null) {
            queryParameters['value'] = requestParameters['value'];
        }
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/count/equals/number`,
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.CountContactsByVariableResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает только общее количество контактов, у которых числовая переменная точно равна переданному значению.
     * Посчитать контактов по точному числовому значению переменной
     */
    async getByVariableCountEqualsNumber(requestParameters, initOverrides) {
        const response = await this.getByVariableCountEqualsNumberRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает только общее количество контактов, у которых строковая переменная точно равна переданному значению.
     * Посчитать контактов по точному строковому значению переменной
     */
    async getByVariableCountEqualsStringRaw(requestParameters, initOverrides) {
        if (requestParameters['projectId'] == null) {
            throw new runtime.RequiredError('projectId', 'Required parameter "projectId" was null or undefined when calling getByVariableCountEqualsString().');
        }
        if (requestParameters['variableName'] == null) {
            throw new runtime.RequiredError('variableName', 'Required parameter "variableName" was null or undefined when calling getByVariableCountEqualsString().');
        }
        if (requestParameters['value'] == null) {
            throw new runtime.RequiredError('value', 'Required parameter "value" was null or undefined when calling getByVariableCountEqualsString().');
        }
        const queryParameters = {};
        if (requestParameters['projectId'] != null) {
            queryParameters['project_id'] = requestParameters['projectId'];
        }
        if (requestParameters['channelIds'] != null) {
            queryParameters['channel_ids'] = requestParameters['channelIds'];
        }
        if (requestParameters['contactId'] != null) {
            queryParameters['contact_id'] = requestParameters['contactId'];
        }
        if (requestParameters['variableName'] != null) {
            queryParameters['variable_name'] = requestParameters['variableName'];
        }
        if (requestParameters['value'] != null) {
            queryParameters['value'] = requestParameters['value'];
        }
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/count/equals/string`,
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.CountContactsByVariableResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает только общее количество контактов, у которых строковая переменная точно равна переданному значению.
     * Посчитать контактов по точному строковому значению переменной
     */
    async getByVariableCountEqualsString(requestParameters, initOverrides) {
        const response = await this.getByVariableCountEqualsStringRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает только общее количество контактов с заданной переменной. Подсчёт выполняется отдельно от загрузки страниц списка.
     * Посчитать контактов, у которых существует переменная
     */
    async getByVariableCountExistsRaw(requestParameters, initOverrides) {
        if (requestParameters['projectId'] == null) {
            throw new runtime.RequiredError('projectId', 'Required parameter "projectId" was null or undefined when calling getByVariableCountExists().');
        }
        if (requestParameters['variableName'] == null) {
            throw new runtime.RequiredError('variableName', 'Required parameter "variableName" was null or undefined when calling getByVariableCountExists().');
        }
        const queryParameters = {};
        if (requestParameters['projectId'] != null) {
            queryParameters['project_id'] = requestParameters['projectId'];
        }
        if (requestParameters['channelIds'] != null) {
            queryParameters['channel_ids'] = requestParameters['channelIds'];
        }
        if (requestParameters['contactId'] != null) {
            queryParameters['contact_id'] = requestParameters['contactId'];
        }
        if (requestParameters['variableName'] != null) {
            queryParameters['variable_name'] = requestParameters['variableName'];
        }
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/count/exists`,
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.CountContactsByVariableResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает только общее количество контактов с заданной переменной. Подсчёт выполняется отдельно от загрузки страниц списка.
     * Посчитать контактов, у которых существует переменная
     */
    async getByVariableCountExists(requestParameters, initOverrides) {
        const response = await this.getByVariableCountExistsRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает страницу контактов с существующей переменной-массивом без элементов.
     * Найти контактов с пустым массивом
     */
    async getByVariableSearchArrayEmptyRaw(requestParameters, initOverrides) {
        if (requestParameters['projectId'] == null) {
            throw new runtime.RequiredError('projectId', 'Required parameter "projectId" was null or undefined when calling getByVariableSearchArrayEmpty().');
        }
        if (requestParameters['variableName'] == null) {
            throw new runtime.RequiredError('variableName', 'Required parameter "variableName" was null or undefined when calling getByVariableSearchArrayEmpty().');
        }
        const queryParameters = {};
        if (requestParameters['projectId'] != null) {
            queryParameters['project_id'] = requestParameters['projectId'];
        }
        if (requestParameters['channelIds'] != null) {
            queryParameters['channel_ids'] = requestParameters['channelIds'];
        }
        if (requestParameters['contactId'] != null) {
            queryParameters['contact_id'] = requestParameters['contactId'];
        }
        if (requestParameters['variableName'] != null) {
            queryParameters['variable_name'] = requestParameters['variableName'];
        }
        if (requestParameters['includeValue'] != null) {
            queryParameters['include_value'] = requestParameters['includeValue'];
        }
        if (requestParameters['limit'] != null) {
            queryParameters['limit'] = requestParameters['limit'];
        }
        if (requestParameters['contactIds'] != null) {
            queryParameters['contact_ids'] = requestParameters['contactIds'];
        }
        if (requestParameters['order'] != null) {
            queryParameters['order'] = requestParameters['order'];
        }
        if (requestParameters['cursor'] != null) {
            queryParameters['cursor'] = requestParameters['cursor'];
        }
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/search/array/empty`,
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.SearchContactsByVariableResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает страницу контактов с существующей переменной-массивом без элементов.
     * Найти контактов с пустым массивом
     */
    async getByVariableSearchArrayEmpty(requestParameters, initOverrides) {
        const response = await this.getByVariableSearchArrayEmptyRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает страницу контактов с длиной массива больше либо равной заданной.
     * Найти контактов, чьи массивы не короче заданной длины
     */
    async getByVariableSearchArrayLengthAtLeastRaw(requestParameters, initOverrides) {
        if (requestParameters['projectId'] == null) {
            throw new runtime.RequiredError('projectId', 'Required parameter "projectId" was null or undefined when calling getByVariableSearchArrayLengthAtLeast().');
        }
        if (requestParameters['variableName'] == null) {
            throw new runtime.RequiredError('variableName', 'Required parameter "variableName" was null or undefined when calling getByVariableSearchArrayLengthAtLeast().');
        }
        if (requestParameters['length'] == null) {
            throw new runtime.RequiredError('length', 'Required parameter "length" was null or undefined when calling getByVariableSearchArrayLengthAtLeast().');
        }
        const queryParameters = {};
        if (requestParameters['projectId'] != null) {
            queryParameters['project_id'] = requestParameters['projectId'];
        }
        if (requestParameters['channelIds'] != null) {
            queryParameters['channel_ids'] = requestParameters['channelIds'];
        }
        if (requestParameters['contactId'] != null) {
            queryParameters['contact_id'] = requestParameters['contactId'];
        }
        if (requestParameters['variableName'] != null) {
            queryParameters['variable_name'] = requestParameters['variableName'];
        }
        if (requestParameters['includeValue'] != null) {
            queryParameters['include_value'] = requestParameters['includeValue'];
        }
        if (requestParameters['limit'] != null) {
            queryParameters['limit'] = requestParameters['limit'];
        }
        if (requestParameters['contactIds'] != null) {
            queryParameters['contact_ids'] = requestParameters['contactIds'];
        }
        if (requestParameters['order'] != null) {
            queryParameters['order'] = requestParameters['order'];
        }
        if (requestParameters['cursor'] != null) {
            queryParameters['cursor'] = requestParameters['cursor'];
        }
        if (requestParameters['length'] != null) {
            queryParameters['length'] = requestParameters['length'];
        }
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/search/array/length-at-least`,
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.SearchContactsByVariableResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает страницу контактов с длиной массива больше либо равной заданной.
     * Найти контактов, чьи массивы не короче заданной длины
     */
    async getByVariableSearchArrayLengthAtLeast(requestParameters, initOverrides) {
        const response = await this.getByVariableSearchArrayLengthAtLeastRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает страницу контактов с длиной массива меньше либо равной заданной.
     * Найти контактов, чьи массивы не длиннее заданного значения
     */
    async getByVariableSearchArrayLengthAtMostRaw(requestParameters, initOverrides) {
        if (requestParameters['projectId'] == null) {
            throw new runtime.RequiredError('projectId', 'Required parameter "projectId" was null or undefined when calling getByVariableSearchArrayLengthAtMost().');
        }
        if (requestParameters['variableName'] == null) {
            throw new runtime.RequiredError('variableName', 'Required parameter "variableName" was null or undefined when calling getByVariableSearchArrayLengthAtMost().');
        }
        if (requestParameters['length'] == null) {
            throw new runtime.RequiredError('length', 'Required parameter "length" was null or undefined when calling getByVariableSearchArrayLengthAtMost().');
        }
        const queryParameters = {};
        if (requestParameters['projectId'] != null) {
            queryParameters['project_id'] = requestParameters['projectId'];
        }
        if (requestParameters['channelIds'] != null) {
            queryParameters['channel_ids'] = requestParameters['channelIds'];
        }
        if (requestParameters['contactId'] != null) {
            queryParameters['contact_id'] = requestParameters['contactId'];
        }
        if (requestParameters['variableName'] != null) {
            queryParameters['variable_name'] = requestParameters['variableName'];
        }
        if (requestParameters['includeValue'] != null) {
            queryParameters['include_value'] = requestParameters['includeValue'];
        }
        if (requestParameters['limit'] != null) {
            queryParameters['limit'] = requestParameters['limit'];
        }
        if (requestParameters['contactIds'] != null) {
            queryParameters['contact_ids'] = requestParameters['contactIds'];
        }
        if (requestParameters['order'] != null) {
            queryParameters['order'] = requestParameters['order'];
        }
        if (requestParameters['cursor'] != null) {
            queryParameters['cursor'] = requestParameters['cursor'];
        }
        if (requestParameters['length'] != null) {
            queryParameters['length'] = requestParameters['length'];
        }
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/search/array/length-at-most`,
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.SearchContactsByVariableResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает страницу контактов с длиной массива меньше либо равной заданной.
     * Найти контактов, чьи массивы не длиннее заданного значения
     */
    async getByVariableSearchArrayLengthAtMost(requestParameters, initOverrides) {
        const response = await this.getByVariableSearchArrayLengthAtMostRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает страницу контактов с точным количеством элементов массива.
     * Найти контактов с массивом заданной длины
     */
    async getByVariableSearchArrayLengthEqualsRaw(requestParameters, initOverrides) {
        if (requestParameters['projectId'] == null) {
            throw new runtime.RequiredError('projectId', 'Required parameter "projectId" was null or undefined when calling getByVariableSearchArrayLengthEquals().');
        }
        if (requestParameters['variableName'] == null) {
            throw new runtime.RequiredError('variableName', 'Required parameter "variableName" was null or undefined when calling getByVariableSearchArrayLengthEquals().');
        }
        if (requestParameters['length'] == null) {
            throw new runtime.RequiredError('length', 'Required parameter "length" was null or undefined when calling getByVariableSearchArrayLengthEquals().');
        }
        const queryParameters = {};
        if (requestParameters['projectId'] != null) {
            queryParameters['project_id'] = requestParameters['projectId'];
        }
        if (requestParameters['channelIds'] != null) {
            queryParameters['channel_ids'] = requestParameters['channelIds'];
        }
        if (requestParameters['contactId'] != null) {
            queryParameters['contact_id'] = requestParameters['contactId'];
        }
        if (requestParameters['variableName'] != null) {
            queryParameters['variable_name'] = requestParameters['variableName'];
        }
        if (requestParameters['includeValue'] != null) {
            queryParameters['include_value'] = requestParameters['includeValue'];
        }
        if (requestParameters['limit'] != null) {
            queryParameters['limit'] = requestParameters['limit'];
        }
        if (requestParameters['contactIds'] != null) {
            queryParameters['contact_ids'] = requestParameters['contactIds'];
        }
        if (requestParameters['order'] != null) {
            queryParameters['order'] = requestParameters['order'];
        }
        if (requestParameters['cursor'] != null) {
            queryParameters['cursor'] = requestParameters['cursor'];
        }
        if (requestParameters['length'] != null) {
            queryParameters['length'] = requestParameters['length'];
        }
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/search/array/length-equals`,
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.SearchContactsByVariableResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает страницу контактов с точным количеством элементов массива.
     * Найти контактов с массивом заданной длины
     */
    async getByVariableSearchArrayLengthEquals(requestParameters, initOverrides) {
        const response = await this.getByVariableSearchArrayLengthEqualsRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает страницу контактов, у которых массив содержит хотя бы один элемент.
     * Найти контактов с непустым массивом
     */
    async getByVariableSearchArrayNotEmptyRaw(requestParameters, initOverrides) {
        if (requestParameters['projectId'] == null) {
            throw new runtime.RequiredError('projectId', 'Required parameter "projectId" was null or undefined when calling getByVariableSearchArrayNotEmpty().');
        }
        if (requestParameters['variableName'] == null) {
            throw new runtime.RequiredError('variableName', 'Required parameter "variableName" was null or undefined when calling getByVariableSearchArrayNotEmpty().');
        }
        const queryParameters = {};
        if (requestParameters['projectId'] != null) {
            queryParameters['project_id'] = requestParameters['projectId'];
        }
        if (requestParameters['channelIds'] != null) {
            queryParameters['channel_ids'] = requestParameters['channelIds'];
        }
        if (requestParameters['contactId'] != null) {
            queryParameters['contact_id'] = requestParameters['contactId'];
        }
        if (requestParameters['variableName'] != null) {
            queryParameters['variable_name'] = requestParameters['variableName'];
        }
        if (requestParameters['includeValue'] != null) {
            queryParameters['include_value'] = requestParameters['includeValue'];
        }
        if (requestParameters['limit'] != null) {
            queryParameters['limit'] = requestParameters['limit'];
        }
        if (requestParameters['contactIds'] != null) {
            queryParameters['contact_ids'] = requestParameters['contactIds'];
        }
        if (requestParameters['order'] != null) {
            queryParameters['order'] = requestParameters['order'];
        }
        if (requestParameters['cursor'] != null) {
            queryParameters['cursor'] = requestParameters['cursor'];
        }
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/by-variable/search/array/not-empty`,
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.SearchContactsByVariableResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает страницу контактов, у которых массив содержит хотя бы один элемент.
     * Найти контактов с непустым массивом
     */
    async getByVariableSearchArrayNotEmpty(requestParameters, initOverrides) {
        const response = await this.getByVariableSearchArrayNotEmptyRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает историю документов согласий, принятых контактом в сегментах проекта.
     * Принятые согласия контакта
     */
    async getConsentAcceptancesRaw(requestParameters, initOverrides) {
        if (requestParameters['contactId'] == null) {
            throw new runtime.RequiredError('contactId', 'Required parameter "contactId" was null or undefined when calling getConsentAcceptances().');
        }
        const queryParameters = {};
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/{contact_id}/consent-acceptances`.replace(`{${"contact_id"}}`, encodeURIComponent(String(requestParameters['contactId']))),
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.SegmentContactConsentAcceptancesResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает историю документов согласий, принятых контактом в сегментах проекта.
     * Принятые согласия контакта
     */
    async getConsentAcceptances(requestParameters, initOverrides) {
        const response = await this.getConsentAcceptancesRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * В проекте связи одной платформы с одинаковым внешним ID пользователя объединяются в один контакт. Возвращаются только доступные каналы. Если контакты проекта временно недоступны, API возвращает HTTP 503.
     * Получить контакты проекта
     */
    async getContactsRaw(requestParameters, initOverrides) {
        if (requestParameters['projectId'] == null) {
            throw new runtime.RequiredError('projectId', 'Required parameter "projectId" was null or undefined when calling getContacts().');
        }
        const queryParameters = {};
        if (requestParameters['projectId'] != null) {
            queryParameters['project_id'] = requestParameters['projectId'];
        }
        if (requestParameters['contactId'] != null) {
            queryParameters['contact_id'] = requestParameters['contactId'];
        }
        if (requestParameters['channelId'] != null) {
            queryParameters['channel_id'] = requestParameters['channelId'];
        }
        if (requestParameters['externalUserId'] != null) {
            queryParameters['external_user_id'] = requestParameters['externalUserId'];
        }
        if (requestParameters['channelType'] != null) {
            queryParameters['channel_type'] = requestParameters['channelType'];
        }
        if (requestParameters['subscribed'] != null) {
            queryParameters['subscribed'] = requestParameters['subscribed'];
        }
        if (requestParameters['view'] != null) {
            queryParameters['view'] = requestParameters['view'];
        }
        if (requestParameters['cursor'] != null) {
            queryParameters['cursor'] = requestParameters['cursor'];
        }
        if (requestParameters['limit'] != null) {
            queryParameters['limit'] = requestParameters['limit'];
        }
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts`,
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ContactsPageDtoFromJSON)(jsonValue));
    }
    /**
     * В проекте связи одной платформы с одинаковым внешним ID пользователя объединяются в один контакт. Возвращаются только доступные каналы. Если контакты проекта временно недоступны, API возвращает HTTP 503.
     * Получить контакты проекта
     */
    async getContacts(requestParameters, initOverrides) {
        const response = await this.getContactsRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает до 1000 ошибок проверки CSV, TSV или TXT и конфликтов записи за страницу. Укажите process_id проверки или импорта. Начните с chunk=0 и offset=0, затем передавайте next_chunk и next_offset в chunk и offset до done=true.
     * Получить отчёт об ошибках импорта контактов из файла
     */
    async getContactsImportFileErrorsRaw(requestParameters, initOverrides) {
        if (requestParameters['channelId'] == null) {
            throw new runtime.RequiredError('channelId', 'Required parameter "channelId" was null or undefined when calling getContactsImportFileErrors().');
        }
        if (requestParameters['processId'] == null) {
            throw new runtime.RequiredError('processId', 'Required parameter "processId" was null or undefined when calling getContactsImportFileErrors().');
        }
        if (requestParameters['chunk'] == null) {
            throw new runtime.RequiredError('chunk', 'Required parameter "chunk" was null or undefined when calling getContactsImportFileErrors().');
        }
        if (requestParameters['offset'] == null) {
            throw new runtime.RequiredError('offset', 'Required parameter "offset" was null or undefined when calling getContactsImportFileErrors().');
        }
        const queryParameters = {};
        if (requestParameters['channelId'] != null) {
            queryParameters['channel_id'] = requestParameters['channelId'];
        }
        if (requestParameters['processId'] != null) {
            queryParameters['process_id'] = requestParameters['processId'];
        }
        if (requestParameters['chunk'] != null) {
            queryParameters['chunk'] = requestParameters['chunk'];
        }
        if (requestParameters['offset'] != null) {
            queryParameters['offset'] = requestParameters['offset'];
        }
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/import/file/errors`,
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ContactFileErrorsPageDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает до 1000 ошибок проверки CSV, TSV или TXT и конфликтов записи за страницу. Укажите process_id проверки или импорта. Начните с chunk=0 и offset=0, затем передавайте next_chunk и next_offset в chunk и offset до done=true.
     * Получить отчёт об ошибках импорта контактов из файла
     */
    async getContactsImportFileErrors(requestParameters, initOverrides) {
        const response = await this.getContactsImportFileErrorsRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * По process_id показывает состояние проверки загруженного CSV, TSV или TXT. В processed_rows видно, сколько строк уже проверено, в total_rows — сколько прочитано. Когда предпросмотр готов (phase=ready), в preview доступны итоги, а в preview.fingerprint — контрольная сумма для запуска импорта.
     * Показать прогресс проверки строк файла и предпросмотр импорта
     */
    async getContactsImportFileStatusRaw(requestParameters, initOverrides) {
        if (requestParameters['channelId'] == null) {
            throw new runtime.RequiredError('channelId', 'Required parameter "channelId" was null or undefined when calling getContactsImportFileStatus().');
        }
        if (requestParameters['processId'] == null) {
            throw new runtime.RequiredError('processId', 'Required parameter "processId" was null or undefined when calling getContactsImportFileStatus().');
        }
        const queryParameters = {};
        if (requestParameters['channelId'] != null) {
            queryParameters['channel_id'] = requestParameters['channelId'];
        }
        if (requestParameters['processId'] != null) {
            queryParameters['process_id'] = requestParameters['processId'];
        }
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/import/file/status`,
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ContactFilePreviewStateDtoFromJSON)(jsonValue));
    }
    /**
     * По process_id показывает состояние проверки загруженного CSV, TSV или TXT. В processed_rows видно, сколько строк уже проверено, в total_rows — сколько прочитано. Когда предпросмотр готов (phase=ready), в preview доступны итоги, а в preview.fingerprint — контрольная сумма для запуска импорта.
     * Показать прогресс проверки строк файла и предпросмотр импорта
     */
    async getContactsImportFileStatus(requestParameters, initOverrides) {
        const response = await this.getContactsImportFileStatusRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Ответы на момент отправки по доступным каналам проекта. До 20 заявок на страницу.
     * Заявки контакта с лендингов
     */
    async getLandingFormsRaw(requestParameters, initOverrides) {
        if (requestParameters['contactId'] == null) {
            throw new runtime.RequiredError('contactId', 'Required parameter "contactId" was null or undefined when calling getLandingForms().');
        }
        if (requestParameters['projectId'] == null) {
            throw new runtime.RequiredError('projectId', 'Required parameter "projectId" was null or undefined when calling getLandingForms().');
        }
        const queryParameters = {};
        if (requestParameters['projectId'] != null) {
            queryParameters['project_id'] = requestParameters['projectId'];
        }
        if (requestParameters['cursor'] != null) {
            queryParameters['cursor'] = requestParameters['cursor'];
        }
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/{contactId}/landing-forms`.replace(`{${"contactId"}}`, encodeURIComponent(String(requestParameters['contactId']))),
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.LandingFormHistoryDtoFromJSON)(jsonValue));
    }
    /**
     * Ответы на момент отправки по доступным каналам проекта. До 20 заявок на страницу.
     * Заявки контакта с лендингов
     */
    async getLandingForms(requestParameters, initOverrides) {
        const response = await this.getLandingFormsRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Без parent_id возвращает utm_source, с parent_id — следующий уровень выбранной ветки. Поиск q возвращает полные подходящие пути. Результат учитывает каналы, сегменты, состояние членства и права пользователя.
     * Получить доступные UTM-метки контактов
     */
    async getSubscriptionUtmTreeRaw(requestParameters, initOverrides) {
        if (requestParameters['projectId'] == null) {
            throw new runtime.RequiredError('projectId', 'Required parameter "projectId" was null or undefined when calling getSubscriptionUtmTree().');
        }
        const queryParameters = {};
        if (requestParameters['projectId'] != null) {
            queryParameters['project_id'] = requestParameters['projectId'];
        }
        if (requestParameters['channelId'] != null) {
            queryParameters['channel_id'] = requestParameters['channelId'];
        }
        if (requestParameters['channelType'] != null) {
            queryParameters['channel_type'] = requestParameters['channelType'];
        }
        if (requestParameters['segmentId'] != null) {
            queryParameters['segment_id'] = requestParameters['segmentId'];
        }
        if (requestParameters['segmentIsMember'] != null) {
            queryParameters['segment_is_member'] = requestParameters['segmentIsMember'];
        }
        if (requestParameters['parentId'] != null) {
            queryParameters['parent_id'] = requestParameters['parentId'];
        }
        if (requestParameters['q'] != null) {
            queryParameters['q'] = requestParameters['q'];
        }
        if (requestParameters['cursor'] != null) {
            queryParameters['cursor'] = requestParameters['cursor'];
        }
        if (requestParameters['limit'] != null) {
            queryParameters['limit'] = requestParameters['limit'];
        }
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/subscription-utm/tree`,
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ContactSubscriptionUtmTreeResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Без parent_id возвращает utm_source, с parent_id — следующий уровень выбранной ветки. Поиск q возвращает полные подходящие пути. Результат учитывает каналы, сегменты, состояние членства и права пользователя.
     * Получить доступные UTM-метки контактов
     */
    async getSubscriptionUtmTree(requestParameters, initOverrides) {
        const response = await this.getSubscriptionUtmTreeRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Укажите ID контакта в contact_id. Для отправки через конкретный канал укажите его полный UUID отдельно в channel_id. Без channel_id система выберет доступный личный диалог с учётом входящих сообщений, подписки и прав на отправку. В ответе вернётся dialog_id выбранной переписки.
     * Отправить сообщение контакту
     */
    async messagesRaw(requestParameters, initOverrides) {
        if (requestParameters['sendContactMessageDto'] == null) {
            throw new runtime.RequiredError('sendContactMessageDto', 'Required parameter "sendContactMessageDto" was null or undefined when calling messages().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_dialogs"]], ["oauth2-user", ["can_manage_dialogs"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/messages`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.SendContactMessageDtoToJSON)(requestParameters['sendContactMessageDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ContactMessageResultDtoFromJSON)(jsonValue));
    }
    /**
     * Укажите ID контакта в contact_id. Для отправки через конкретный канал укажите его полный UUID отдельно в channel_id. Без channel_id система выберет доступный личный диалог с учётом входящих сообщений, подписки и прав на отправку. В ответе вернётся dialog_id выбранной переписки.
     * Отправить сообщение контакту
     */
    async messages(requestParameters, initOverrides) {
        const response = await this.messagesRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Требуется личное подтверждение и prepare_id. Повтор возвращает исходный процесс.
     * Подтвердить подготовленное действие в кабинете
     */
    async refreshRaw(requestParameters, initOverrides) {
        if (requestParameters['confirmBulkOperationDto'] == null) {
            throw new runtime.RequiredError('confirmBulkOperationDto', 'Required parameter "confirmBulkOperationDto" was null or undefined when calling refresh().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/refresh`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.ConfirmBulkOperationDtoToJSON)(requestParameters['confirmBulkOperationDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ProcessResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Требуется личное подтверждение и prepare_id. Повтор возвращает исходный процесс.
     * Подтвердить подготовленное действие в кабинете
     */
    async refresh(requestParameters, initOverrides) {
        const response = await this.refreshRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Ищет контакты по фильтрам и доступным каналам. Для точного выбора передайте до 50 contact_ids или selection_ref временной выборки. Для выбора канала задайте channel_ids. Точный total вычисляется по include_total.
     * Поиск контактов
     */
    async searchRaw(requestParameters, initOverrides) {
        if (requestParameters['searchContactsDto'] == null) {
            throw new runtime.RequiredError('searchContactsDto', 'Required parameter "searchContactsDto" was null or undefined when calling search().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/search`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.SearchContactsDtoToJSON)(requestParameters['searchContactsDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ContactSearchPageDtoFromJSON)(jsonValue));
    }
    /**
     * Ищет контакты по фильтрам и доступным каналам. Для точного выбора передайте до 50 contact_ids или selection_ref временной выборки. Для выбора канала задайте channel_ids. Точный total вычисляется по include_total.
     * Поиск контактов
     */
    async search(requestParameters, initOverrides) {
        const response = await this.searchRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает отдельную выборку контактов по автоматизации, шагу и статусу. Общие фильтры контактов к ней не применяются.
     * Найти контактов по состоянию автоматизации
     */
    async searchByAutomationRaw(requestParameters, initOverrides) {
        if (requestParameters['searchContactsByAutomationDto'] == null) {
            throw new runtime.RequiredError('searchContactsByAutomationDto', 'Required parameter "searchContactsByAutomationDto" was null or undefined when calling searchByAutomation().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/search/by-automation`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.SearchContactsByAutomationDtoToJSON)(requestParameters['searchContactsByAutomationDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.SearchContactsByAutomationResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает отдельную выборку контактов по автоматизации, шагу и статусу. Общие фильтры контактов к ней не применяются.
     * Найти контактов по состоянию автоматизации
     */
    async searchByAutomation(requestParameters, initOverrides) {
        const response = await this.searchByAutomationRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Показывает, кому доставили сообщение рассылки, кто его прочитал и у кого отправка завершилась ошибкой. По run_id возвращает страницу получателей запуска и итоги по каналам. Можно выбрать каналы, проверить одного контакта по contact_id или отобрать получателей по result, например delivered или read.
     * Показать результаты отправки по получателям запуска рассылки
     */
    async searchByDeliveryRaw(requestParameters, initOverrides) {
        if (requestParameters['searchContactsByDeliveryDto'] == null) {
            throw new runtime.RequiredError('searchContactsByDeliveryDto', 'Required parameter "searchContactsByDeliveryDto" was null or undefined when calling searchByDelivery().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/search/by-delivery`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.SearchContactsByDeliveryDtoToJSON)(requestParameters['searchContactsByDeliveryDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.SearchContactsByDeliveryResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Показывает, кому доставили сообщение рассылки, кто его прочитал и у кого отправка завершилась ошибкой. По run_id возвращает страницу получателей запуска и итоги по каналам. Можно выбрать каналы, проверить одного контакта по contact_id или отобрать получателей по result, например delivered или read.
     * Показать результаты отправки по получателям запуска рассылки
     */
    async searchByDelivery(requestParameters, initOverrides) {
        const response = await this.searchByDeliveryRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Требуется личное подтверждение и prepare_id. Повтор возвращает исходный процесс.
     * Подтвердить подготовленное действие в кабинете
     */
    async segmentOperationRaw(requestParameters, initOverrides) {
        if (requestParameters['confirmBulkOperationDto'] == null) {
            throw new runtime.RequiredError('confirmBulkOperationDto', 'Required parameter "confirmBulkOperationDto" was null or undefined when calling segmentOperation().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/segment-operation`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.ConfirmBulkOperationDtoToJSON)(requestParameters['confirmBulkOperationDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ProcessResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Требуется личное подтверждение и prepare_id. Повтор возвращает исходный процесс.
     * Подтвердить подготовленное действие в кабинете
     */
    async segmentOperation(requestParameters, initOverrides) {
        const response = await this.segmentOperationRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Добавляет контакт в сегмент сразу для всех его каналов. Достаточно права управления контактами в одном действующем канале контакта. Вступление может запустить автоматизацию. Без указания канала или диалога агент не назначается и ответ на подписку не отправляется. Сегмент должен быть из того же проекта и допускать ручное изменение состава.
     * Добавить доступного контакта в сегмент
     */
    async segmentsRaw(requestParameters, initOverrides) {
        if (requestParameters['contactId'] == null) {
            throw new runtime.RequiredError('contactId', 'Required parameter "contactId" was null or undefined when calling segments().');
        }
        if (requestParameters['segmentId'] == null) {
            throw new runtime.RequiredError('segmentId', 'Required parameter "segmentId" was null or undefined when calling segments().');
        }
        const queryParameters = {};
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/{contact_id}/segments/{segmentId}`.replace(`{${"contact_id"}}`, encodeURIComponent(String(requestParameters['contactId']))).replace(`{${"segmentId"}}`, encodeURIComponent(String(requestParameters['segmentId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ContactResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Добавляет контакт в сегмент сразу для всех его каналов. Достаточно права управления контактами в одном действующем канале контакта. Вступление может запустить автоматизацию. Без указания канала или диалога агент не назначается и ответ на подписку не отправляется. Сегмент должен быть из того же проекта и допускать ручное изменение состава.
     * Добавить доступного контакта в сегмент
     */
    async segments(requestParameters, initOverrides) {
        const response = await this.segmentsRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Для точного списка, который нельзя выразить обычными фильтрами, в том числе для более чем 50 ID. Возвращает total и selection_ref на 24 часа. При просмотре заново проверяются права на каналы. Для поиска передайте filters.selection_ref, для открытия списка в кабинете — selection_ref в senler.openContacts.
     * Создать временную выборку контактов по ID
     */
    async selectionsRaw(requestParameters, initOverrides) {
        if (requestParameters['createContactSelectionDto'] == null) {
            throw new runtime.RequiredError('createContactSelectionDto', 'Required parameter "createContactSelectionDto" was null or undefined when calling selections().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/selections`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.CreateContactSelectionDtoToJSON)(requestParameters['createContactSelectionDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ContactSelectionDtoFromJSON)(jsonValue));
    }
    /**
     * Для точного списка, который нельзя выразить обычными фильтрами, в том числе для более чем 50 ID. Возвращает total и selection_ref на 24 часа. При просмотре заново проверяются права на каналы. Для поиска передайте filters.selection_ref, для открытия списка в кабинете — selection_ref в senler.openContacts.
     * Создать временную выборку контактов по ID
     */
    async selections(requestParameters, initOverrides) {
        const response = await this.selectionsRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * В поле id возвращается идентификатор процесса. Чтобы применить действие напрямую, используйте POST /api/contacts/{contact_id}/actions/{action}.
     * Создать процесс для действия приложения над одним контактом
     */
    async singleOperationRaw(requestParameters, initOverrides) {
        if (requestParameters['executeSingleContactOperationDto'] == null) {
            throw new runtime.RequiredError('executeSingleContactOperationDto', 'Required parameter "executeSingleContactOperationDto" was null or undefined when calling singleOperation().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/single-operation`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.ExecuteSingleContactOperationDtoToJSON)(requestParameters['executeSingleContactOperationDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ProcessResponseDtoFromJSON)(jsonValue));
    }
    /**
     * В поле id возвращается идентификатор процесса. Чтобы применить действие напрямую, используйте POST /api/contacts/{contact_id}/actions/{action}.
     * Создать процесс для действия приложения над одним контактом
     */
    async singleOperation(requestParameters, initOverrides) {
        const response = await this.singleOperationRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Читает результат ранее запущенного действия без повторного выполнения.
     * Получить результат действия приложения для одного контакта
     */
    async singleOperationResultRaw(requestParameters, initOverrides) {
        if (requestParameters['getSingleContactResultDto'] == null) {
            throw new runtime.RequiredError('getSingleContactResultDto', 'Required parameter "getSingleContactResultDto" was null or undefined when calling singleOperationResult().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/single-operation/result`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.GetSingleContactResultDtoToJSON)(requestParameters['getSingleContactResultDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.SingleContactOperationResultDtoFromJSON)(jsonValue));
    }
    /**
     * Читает результат ранее запущенного действия без повторного выполнения.
     * Получить результат действия приложения для одного контакта
     */
    async singleOperationResult(requestParameters, initOverrides) {
        const response = await this.singleOperationResultRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Укажите проект и контакт. Одним запросом меняйте одно поле. Для изменения достаточно права управления контактами хотя бы в одном из каналов контакта.
     * Изменить общее поле контакта
     */
    async updateProfileRaw(requestParameters, initOverrides) {
        if (requestParameters['editContactDto'] == null) {
            throw new runtime.RequiredError('editContactDto', 'Required parameter "editContactDto" was null or undefined when calling updateProfile().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/profile`,
            method: 'PATCH',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.EditContactDtoToJSON)(requestParameters['editContactDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.EditedContactDtoFromJSON)(jsonValue));
    }
    /**
     * Укажите проект и контакт. Одним запросом меняйте одно поле. Для изменения достаточно права управления контактами хотя бы в одном из каналов контакта.
     * Изменить общее поле контакта
     */
    async updateProfile(requestParameters, initOverrides) {
        const response = await this.updateProfileRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Проверяет, разрешил ли пользователь сообщения от сообщества (VK), и добавляет контакта в канал.  **Поддерживаемые платформы:** VK  **Поведение:** - Если пользователь разрешил сообщения → создаёт контакта (или обновляет существующего) и возвращает данные - Если пользователь НЕ разрешил → 403 Forbidden - Если контакт уже существует и подписан → возвращает существующего (is_new: false) - Если контакт существует, но отписан → обновляет статус подписки и возвращает (is_new: false)
     * Проверить подписку и добавить контакта
     */
    async verifySubscriptionRaw(requestParameters, initOverrides) {
        if (requestParameters['verifySubscriptionAndAddDto'] == null) {
            throw new runtime.RequiredError('verifySubscriptionAndAddDto', 'Required parameter "verifySubscriptionAndAddDto" was null or undefined when calling verifySubscription().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_contacts"]], ["oauth2-user", ["can_manage_contacts"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/contacts/verify-subscription`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.VerifySubscriptionAndAddDtoToJSON)(requestParameters['verifySubscriptionAndAddDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.VerifySubscriptionAndAddResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Проверяет, разрешил ли пользователь сообщения от сообщества (VK), и добавляет контакта в канал.  **Поддерживаемые платформы:** VK  **Поведение:** - Если пользователь разрешил сообщения → создаёт контакта (или обновляет существующего) и возвращает данные - Если пользователь НЕ разрешил → 403 Forbidden - Если контакт уже существует и подписан → возвращает существующего (is_new: false) - Если контакт существует, но отписан → обновляет статус подписки и возвращает (is_new: false)
     * Проверить подписку и добавить контакта
     */
    async verifySubscription(requestParameters, initOverrides) {
        const response = await this.verifySubscriptionRaw(requestParameters, initOverrides);
        return await response.value();
    }
}
exports.ContactsApi = ContactsApi;
/**
 * @export
 */
exports.ExportAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ActionsAddToSegmentAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ActionsAssignDialogAgentAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ActionsRemoveFromSegmentAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ActionsStartAutomationAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ActionsSyncProfileAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.AgentOperationAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.AutomationOperationAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.BulkConfirmAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.BulkRetryAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ByVariableCountArrayContainsAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ByVariableCountArrayContainsAllAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ByVariableCountArrayContainsAnyAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ByVariableExportArrayContainsAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ByVariableExportArrayContainsAllAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ByVariableExportArrayContainsAnyAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ByVariableExportArrayEmptyAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ByVariableExportArrayLengthAtLeastAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ByVariableExportArrayLengthAtMostAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ByVariableExportArrayLengthEqualsAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ByVariableExportArrayNotEmptyAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ByVariableExportEqualsBooleanAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ByVariableExportEqualsNullAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ByVariableExportEqualsNumberAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ByVariableExportEqualsStringAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ByVariableExportExistsAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ByVariableSearchArrayContainsAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ByVariableSearchArrayContainsAllAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ByVariableSearchArrayContainsAnyAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ByVariableSearchEqualsBooleanAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ByVariableSearchEqualsNullAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ByVariableSearchEqualsNumberAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ByVariableSearchEqualsStringAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ByVariableSearchExistsAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ByVariableSelectionCountAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ByVariableSelectionExportAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ByVariableSelectionSearchAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ChannelsActionsAddToSegmentAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ChannelsActionsAssignDialogAgentAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ChannelsActionsStartAutomationAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ContactsBulkPreparationAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ContactsBulkPrepareAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ContactsImportAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ContactsImportFileInspectAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ContactsImportFilePreviewAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ContactsImportFileResumeAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ContactsImportFileRetryAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ContactsImportFileStartAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ContactsImportFileUploadAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ContactsImportTableParseAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ContactsImportTablePreviewAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ContactsImportTableStartAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ContactsImportTableSuggestAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.DeleteSegmentsAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ExportByDeliveryAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetAutomationOptionsTypeEnum = {
    Contextual: 'contextual',
    Background: 'background'
};
/**
 * @export
 */
exports.GetAutomationOptionsChannelTypeEnum = {
    Vk: 'vk',
    Tg: 'tg',
    Max: 'max',
    Discord: 'discord',
    Widget: 'widget',
    Streamvi: 'streamvi',
    Email: 'email',
    Avito: 'avito',
    Inst: 'inst',
    Facebook: 'facebook',
    Whatsapp: 'whatsapp'
};
/**
 * @export
 */
exports.GetAutomationOptionsAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetBulkRecipientChannelScopeChannelTypeEnum = {
    Vk: 'vk',
    Tg: 'tg',
    Max: 'max',
    Discord: 'discord',
    Widget: 'widget',
    Streamvi: 'streamvi',
    Email: 'email',
    Avito: 'avito',
    Inst: 'inst',
    Facebook: 'facebook',
    Whatsapp: 'whatsapp'
};
/**
 * @export
 */
exports.GetBulkRecipientChannelScopeAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetByVariableCountArrayEmptyAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetByVariableCountArrayLengthAtLeastAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetByVariableCountArrayLengthAtMostAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetByVariableCountArrayLengthEqualsAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetByVariableCountArrayNotEmptyAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetByVariableCountEqualsBooleanAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetByVariableCountEqualsNullAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetByVariableCountEqualsNumberAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetByVariableCountEqualsStringAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetByVariableCountExistsAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetByVariableSearchArrayEmptyOrderEnum = {
    Default: 'default',
    LengthAsc: 'length_asc',
    LengthDesc: 'length_desc'
};
/**
 * @export
 */
exports.GetByVariableSearchArrayEmptyAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetByVariableSearchArrayLengthAtLeastOrderEnum = {
    Default: 'default',
    LengthAsc: 'length_asc',
    LengthDesc: 'length_desc'
};
/**
 * @export
 */
exports.GetByVariableSearchArrayLengthAtLeastAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetByVariableSearchArrayLengthAtMostOrderEnum = {
    Default: 'default',
    LengthAsc: 'length_asc',
    LengthDesc: 'length_desc'
};
/**
 * @export
 */
exports.GetByVariableSearchArrayLengthAtMostAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetByVariableSearchArrayLengthEqualsOrderEnum = {
    Default: 'default',
    LengthAsc: 'length_asc',
    LengthDesc: 'length_desc'
};
/**
 * @export
 */
exports.GetByVariableSearchArrayLengthEqualsAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetByVariableSearchArrayNotEmptyOrderEnum = {
    Default: 'default',
    LengthAsc: 'length_asc',
    LengthDesc: 'length_desc'
};
/**
 * @export
 */
exports.GetByVariableSearchArrayNotEmptyAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetConsentAcceptancesAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetContactsChannelTypeEnum = {
    Vk: 'vk',
    Tg: 'tg',
    Max: 'max',
    Discord: 'discord',
    Widget: 'widget',
    Streamvi: 'streamvi',
    Email: 'email',
    Avito: 'avito',
    Inst: 'inst',
    Facebook: 'facebook',
    Whatsapp: 'whatsapp'
};
/**
 * @export
 */
exports.GetContactsSubscribedEnum = {
    True: 'true',
    False: 'false'
};
/**
 * @export
 */
exports.GetContactsViewEnum = {
    Full: 'full',
    Brief: 'brief'
};
/**
 * @export
 */
exports.GetContactsAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetContactsImportFileErrorsAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetContactsImportFileStatusAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetLandingFormsAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetSubscriptionUtmTreeChannelTypeEnum = {
    Vk: 'vk',
    Tg: 'tg',
    Max: 'max',
    Discord: 'discord',
    Widget: 'widget',
    Streamvi: 'streamvi',
    Email: 'email',
    Avito: 'avito',
    Inst: 'inst',
    Facebook: 'facebook',
    Whatsapp: 'whatsapp'
};
/**
 * @export
 */
exports.GetSubscriptionUtmTreeAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.MessagesAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.RefreshAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.SearchAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.SearchByAutomationAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.SearchByDeliveryAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.SegmentOperationAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.SegmentsAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.SelectionsAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.SingleOperationAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.SingleOperationResultAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.UpdateProfileAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.VerifySubscriptionAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
