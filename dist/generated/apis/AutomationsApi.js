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
exports.GetNodesSearchAcceptLanguageEnum = exports.GetNodesSearchTypesEnum = exports.GetNodesSearchViewEnum = exports.GetNodesHttpResponseSampleAcceptLanguageEnum = exports.GetNodesAcceptLanguageEnum = exports.GetNodesViewEnum = exports.GetNodeTypesAcceptLanguageEnum = exports.GetNodeTypesAutomationTypeEnum = exports.GetNodeTypesResponseEnum = exports.GetIncidentResolutionsAcceptLanguageEnum = exports.GetGraphAcceptLanguageEnum = exports.GetGraphViewEnum = exports.GetFunnelOptionsAcceptLanguageEnum = exports.GetFormulaCatalogAcceptLanguageEnum = exports.GetDialogsRunsAcceptLanguageEnum = exports.GetDialogsRunsStateEnum = exports.GetDialogsRunsStatusEnum = exports.GetDialogsAssignmentsAcceptLanguageEnum = exports.GetChannelsDeliveryRecoveryAcceptLanguageEnum = exports.GetCallEntriesCallersAcceptLanguageEnum = exports.GetAttentionAcceptLanguageEnum = exports.GetAttachmentsAcceptLanguageEnum = exports.FormulaPreviewAcceptLanguageEnum = exports.EdgesAcceptLanguageEnum = exports.DialogsAssignmentsAcceptLanguageEnum = exports.DeleteTestTriggerSessionsAcceptLanguageEnum = exports.DeleteNodesAcceptLanguageEnum = exports.DeleteEdgesAcceptLanguageEnum = exports.DeleteDialogsAssignmentsAcceptLanguageEnum = exports.ChannelsDeliveryRecoveryRetryAcceptLanguageEnum = exports.BatchAcceptLanguageEnum = exports.BatchResponseEnum = exports.AutomationsUpdateAcceptLanguageEnum = exports.AutomationsTestDialogMessagesAcceptLanguageEnum = exports.AutomationsPauseAcceptLanguageEnum = exports.AutomationsListAcceptLanguageEnum = exports.AutomationsListChannelTypeEnum = exports.AutomationsListTypeEnum = exports.AutomationsGetVersionsAcceptLanguageEnum = exports.AutomationsGetTestDialogAcceptLanguageEnum = exports.AutomationsGetByIdAcceptLanguageEnum = exports.AutomationsDeactivateAcceptLanguageEnum = exports.AutomationsCreateAcceptLanguageEnum = exports.AutomationsAvatarUploadUrlAcceptLanguageEnum = exports.AutomationsAvatarFromUrlAcceptLanguageEnum = exports.AutomationsAvatarConfirmAcceptLanguageEnum = exports.AttachmentsUploadUrlAcceptLanguageEnum = exports.AttachmentsFromUrlAcceptLanguageEnum = exports.AttachmentsConfirmAcceptLanguageEnum = exports.AutomationsApi = void 0;
exports.VersionsRestoreAcceptLanguageEnum = exports.VersionsRestoreResponseEnum = exports.VariableFormatPreviewAcceptLanguageEnum = exports.VariableConversionPreviewAcceptLanguageEnum = exports.ValidateAcceptLanguageEnum = exports.UpdateNodesHttpResponseSampleAcceptLanguageEnum = exports.UpdateNodesAcceptLanguageEnum = exports.TestTriggerSessionsEventsAcceptLanguageEnum = exports.TestTriggerSessionsAcceptLanguageEnum = exports.TestRunsAcceptLanguageEnum = exports.RunsTasksRetryAcceptLanguageEnum = exports.RunsPauseAcceptLanguageEnum = exports.RunsIncidentsResolveAcceptLanguageEnum = exports.RunsCancelAcceptLanguageEnum = exports.RunsAcceptLanguageEnum = exports.ResumeAcceptLanguageEnum = exports.PublishAcceptLanguageEnum = exports.NodesValidateAcceptLanguageEnum = exports.NodesHttpPreviewAcceptLanguageEnum = exports.NodesCodePreviewAcceptLanguageEnum = exports.NodesAcceptLanguageEnum = exports.LayoutAcceptLanguageEnum = exports.LayoutResponseEnum = exports.IncidentResolutionsConfirmAcceptLanguageEnum = exports.IncidentResolutionsCancelAcceptLanguageEnum = exports.IncidentResolutionsAcceptLanguageEnum = exports.GetWaitingClientsAcceptLanguageEnum = exports.GetTestTriggerSessionsCurrentAcceptLanguageEnum = exports.GetTestTriggerSessionsAcceptLanguageEnum = exports.GetRuns2AcceptLanguageEnum = exports.GetRunsAcceptLanguageEnum = exports.GetRunsStateEnum = exports.GetRunsStatusEnum = exports.GetRunReferencesAcceptLanguageEnum = exports.GetOptionsAcceptLanguageEnum = exports.GetOptionsChannelTypeEnum = exports.GetOptionsTypeEnum = exports.GetOperatorOptionsAcceptLanguageEnum = exports.GetOperationsAcceptLanguageEnum = void 0;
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
class AutomationsApi extends runtime.BaseAPI {
    /**
     * Проверяет загруженный файл и добавляет его в доступный редактору список вложений автоматизации.
     * Подтвердить загрузку вложения автоматизации
     */
    async attachmentsConfirmRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling attachmentsConfirm().');
        }
        if (requestParameters['confirmUploadDto'] == null) {
            throw new runtime.RequiredError('confirmUploadDto', 'Required parameter "confirmUploadDto" was null or undefined when calling attachmentsConfirm().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/attachments/confirm`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.ConfirmUploadDtoToJSON)(requestParameters['confirmUploadDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ConfirmUploadResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Проверяет загруженный файл и добавляет его в доступный редактору список вложений автоматизации.
     * Подтвердить загрузку вложения автоматизации
     */
    async attachmentsConfirm(requestParameters, initOverrides) {
        const response = await this.attachmentsConfirmRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * По прямому публичному URL или attachment_id загружает изображение, PDF, документ, аудио, видео или архив разрешённого для загрузки типа. URL должен возвращать файл с корректным Content-Type, а не HTML-страницу. Подтверждает файл с учётом квоты проекта. Для шага action.message перенесите значение fileId из ответа импорта в config.message_attachments, например [{\"attachment_id\":\"550e8400-e29b-41d4-a716-446655440021\"}]. В каждом элементе допустимо только поле attachment_id. Максимум 20 МБ и 40 мегапикселей для изображений по URL; меньший лимит проекта сохраняется. Автоматизация не публикуется и не запускается.
     * Импортировать вложение автоматизации по URL или attachment_id
     */
    async attachmentsFromUrlRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling attachmentsFromUrl().');
        }
        if (requestParameters['importAttachmentDto'] == null) {
            throw new runtime.RequiredError('importAttachmentDto', 'Required parameter "importAttachmentDto" was null or undefined when calling attachmentsFromUrl().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/attachments/from-url`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.ImportAttachmentDtoToJSON)(requestParameters['importAttachmentDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ConfirmUploadResponseDtoFromJSON)(jsonValue));
    }
    /**
     * По прямому публичному URL или attachment_id загружает изображение, PDF, документ, аудио, видео или архив разрешённого для загрузки типа. URL должен возвращать файл с корректным Content-Type, а не HTML-страницу. Подтверждает файл с учётом квоты проекта. Для шага action.message перенесите значение fileId из ответа импорта в config.message_attachments, например [{\"attachment_id\":\"550e8400-e29b-41d4-a716-446655440021\"}]. В каждом элементе допустимо только поле attachment_id. Максимум 20 МБ и 40 мегапикселей для изображений по URL; меньший лимит проекта сохраняется. Автоматизация не публикуется и не запускается.
     * Импортировать вложение автоматизации по URL или attachment_id
     */
    async attachmentsFromUrl(requestParameters, initOverrides) {
        const response = await this.attachmentsFromUrlRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Создаёт проектную upload-сессию, не привязанную к каналу или диалогу. После PUT вызовите confirm.
     * Получить временную ссылку для загрузки вложения автоматизации
     */
    async attachmentsUploadUrlRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling attachmentsUploadUrl().');
        }
        if (requestParameters['getUploadUrlDto'] == null) {
            throw new runtime.RequiredError('getUploadUrlDto', 'Required parameter "getUploadUrlDto" was null or undefined when calling attachmentsUploadUrl().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/attachments/upload-url`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.GetUploadUrlDtoToJSON)(requestParameters['getUploadUrlDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.GetUploadUrlResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Создаёт проектную upload-сессию, не привязанную к каналу или диалогу. После PUT вызовите confirm.
     * Получить временную ссылку для загрузки вложения автоматизации
     */
    async attachmentsUploadUrl(requestParameters, initOverrides) {
        const response = await this.attachmentsUploadUrlRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Проверяет загруженный объект и назначает его текущим аватаром указанной автоматизации.
     * Подтвердить загрузку аватара автоматизации
     */
    async automationsAvatarConfirmRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling automationsAvatarConfirm().');
        }
        if (requestParameters['confirmAutomationAvatarUploadDto'] == null) {
            throw new runtime.RequiredError('confirmAutomationAvatarUploadDto', 'Required parameter "confirmAutomationAvatarUploadDto" was null or undefined when calling automationsAvatarConfirm().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/avatar/confirm`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.ConfirmAutomationAvatarUploadDtoToJSON)(requestParameters['confirmAutomationAvatarUploadDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ConfirmAutomationAvatarUploadResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Проверяет загруженный объект и назначает его текущим аватаром указанной автоматизации.
     * Подтвердить загрузку аватара автоматизации
     */
    async automationsAvatarConfirm(requestParameters, initOverrides) {
        const response = await this.automationsAvatarConfirmRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Сохраняет PNG, JPEG или WebP в хранилище и обновляет аватар автоматизации. Максимум 20 МБ и 40 мегапикселей. PUT и подтверждение не нужны.
     * Установить аватар автоматизации по URL или attachment_id
     */
    async automationsAvatarFromUrlRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling automationsAvatarFromUrl().');
        }
        if (requestParameters['importImageDto'] == null) {
            throw new runtime.RequiredError('importImageDto', 'Required parameter "importImageDto" was null or undefined when calling automationsAvatarFromUrl().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/avatar/from-url`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.ImportImageDtoToJSON)(requestParameters['importImageDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ConfirmAutomationAvatarUploadResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Сохраняет PNG, JPEG или WebP в хранилище и обновляет аватар автоматизации. Максимум 20 МБ и 40 мегапикселей. PUT и подтверждение не нужны.
     * Установить аватар автоматизации по URL или attachment_id
     */
    async automationsAvatarFromUrl(requestParameters, initOverrides) {
        const response = await this.automationsAvatarFromUrlRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Создаёт ограниченную по времени загрузочную сессию для изображения указанной автоматизации.
     * Получить временную ссылку для загрузки аватара автоматизации
     */
    async automationsAvatarUploadUrlRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling automationsAvatarUploadUrl().');
        }
        if (requestParameters['getAutomationAvatarUploadUrlDto'] == null) {
            throw new runtime.RequiredError('getAutomationAvatarUploadUrlDto', 'Required parameter "getAutomationAvatarUploadUrlDto" was null or undefined when calling automationsAvatarUploadUrl().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/avatar/upload-url`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.GetAutomationAvatarUploadUrlDtoToJSON)(requestParameters['getAutomationAvatarUploadUrlDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationAvatarUploadUrlResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Создаёт ограниченную по времени загрузочную сессию для изображения указанной автоматизации.
     * Получить временную ссылку для загрузки аватара автоматизации
     */
    async automationsAvatarUploadUrl(requestParameters, initOverrides) {
        const response = await this.automationsAvatarUploadUrlRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Создаёт метаданные и нормализованный черновик с обязательным системным узлом «Начало» в одной Mongo-транзакции. Ответ содержит start_node_id узла «Начало» и draft_revision для первой правки. По умолчанию соедините «Начало» и каждый дополнительный источник запуска с первым исполняемым шагом, если пользователь не задал им отдельные ветки.
     * Создать автоматизацию
     */
    async automationsCreateRaw(requestParameters, initOverrides) {
        if (requestParameters['projectId'] == null) {
            throw new runtime.RequiredError('projectId', 'Required parameter "projectId" was null or undefined when calling automationsCreate().');
        }
        if (requestParameters['createAutomationDto'] == null) {
            throw new runtime.RequiredError('createAutomationDto', 'Required parameter "createAutomationDto" was null or undefined when calling automationsCreate().');
        }
        const queryParameters = {};
        if (requestParameters['projectId'] != null) {
            queryParameters['project_id'] = requestParameters['projectId'];
        }
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.CreateAutomationDtoToJSON)(requestParameters['createAutomationDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationCreatedResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Создаёт метаданные и нормализованный черновик с обязательным системным узлом «Начало» в одной Mongo-транзакции. Ответ содержит start_node_id узла «Начало» и draft_revision для первой правки. По умолчанию соедините «Начало» и каждый дополнительный источник запуска с первым исполняемым шагом, если пользователь не задал им отдельные ветки.
     * Создать автоматизацию
     */
    async automationsCreate(requestParameters, initOverrides) {
        const response = await this.automationsCreateRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Останавливает приём новых событий и мягко удаляет автоматизацию через deleted_at.
     * Удалить автоматизацию
     */
    async automationsDeactivateRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling automationsDeactivate().');
        }
        const queryParameters = {};
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))),
            method: 'DELETE',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.VoidApiResponse(response);
    }
    /**
     * Останавливает приём новых событий и мягко удаляет автоматизацию через deleted_at.
     * Удалить автоматизацию
     */
    async automationsDeactivate(requestParameters, initOverrides) {
        await this.automationsDeactivateRaw(requestParameters, initOverrides);
    }
    /**
     * Возвращает настройки автоматизации, текущую ревизию черновика и точный признак неопубликованных изменений. Шаги и связи в ответ не входят.
     * Получить автоматизацию
     */
    async automationsGetByIdRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling automationsGetById().');
        }
        const queryParameters = {};
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))),
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationDetailResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает настройки автоматизации, текущую ревизию черновика и точный признак неопубликованных изменений. Шаги и связи в ответ не входят.
     * Получить автоматизацию
     */
    async automationsGetById(requestParameters, initOverrides) {
        const response = await this.automationsGetByIdRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает последний изолированный тестовый диалог актуального стартового шага автоматизации, не создавая новый. Стартовый шаг можно ограничить query-параметром.
     * Получить текущий тестовый диалог автоматизации
     */
    async automationsGetTestDialogRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling automationsGetTestDialog().');
        }
        const queryParameters = {};
        if (requestParameters['sessionId'] != null) {
            queryParameters['session_id'] = requestParameters['sessionId'];
        }
        if (requestParameters['triggerNodeId'] != null) {
            queryParameters['trigger_node_id'] = requestParameters['triggerNodeId'];
        }
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/test-dialog`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))),
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.CurrentAutomationTestDialogDataDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает последний изолированный тестовый диалог актуального стартового шага автоматизации, не создавая новый. Стартовый шаг можно ограничить query-параметром.
     * Получить текущий тестовый диалог автоматизации
     */
    async automationsGetTestDialog(requestParameters, initOverrides) {
        const response = await this.automationsGetTestDialogRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает неизменяемые снимки публикаций с автором и размером схемы.
     * История опубликованных версий автоматизации
     */
    async automationsGetVersionsRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling automationsGetVersions().');
        }
        const queryParameters = {};
        if (requestParameters['limit'] != null) {
            queryParameters['limit'] = requestParameters['limit'];
        }
        if (requestParameters['beforeVersion'] != null) {
            queryParameters['before_version'] = requestParameters['beforeVersion'];
        }
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/versions`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))),
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationVersionHistoryResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает неизменяемые снимки публикаций с автором и размером схемы.
     * История опубликованных версий автоматизации
     */
    async automationsGetVersions(requestParameters, initOverrides) {
        const response = await this.automationsGetVersionsRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает метаданные и признак неопубликованных изменений. Графы в ответ не входят: признак считается сравнением черновика с активной опубликованной версией.
     * Получить автоматизации проекта
     */
    async automationsListRaw(requestParameters, initOverrides) {
        if (requestParameters['projectId'] == null) {
            throw new runtime.RequiredError('projectId', 'Required parameter "projectId" was null or undefined when calling automationsList().');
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
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations`,
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationListResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает метаданные и признак неопубликованных изменений. Графы в ответ не входят: признак считается сравнением черновика с активной опубликованной версией.
     * Получить автоматизации проекта
     */
    async automationsList(requestParameters, initOverrides) {
        const response = await this.automationsListRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Позволяет поставить автоматизацию на паузу. Блокирует новые запуски и сохраняет прогресс текущих.
     * Выключить автоматизацию и приостановить все запуски
     */
    async automationsPauseRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling automationsPause().');
        }
        const queryParameters = {};
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/pause`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationStatusResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Позволяет поставить автоматизацию на паузу. Блокирует новые запуски и сохраняет прогресс текущих.
     * Выключить автоматизацию и приостановить все запуски
     */
    async automationsPause(requestParameters, initOverrides) {
        const response = await this.automationsPauseRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Сохраняет сообщение только в изолированном диалоге указанной сессии. Запуск зафиксированной тестовой версии происходит только при совпадении условия триггера.
     * Отправить первое сообщение в тестовый диалог автоматизации
     */
    async automationsTestDialogMessagesRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling automationsTestDialogMessages().');
        }
        if (requestParameters['sessionId'] == null) {
            throw new runtime.RequiredError('sessionId', 'Required parameter "sessionId" was null or undefined when calling automationsTestDialogMessages().');
        }
        if (requestParameters['sendFirstTestMessageDto'] == null) {
            throw new runtime.RequiredError('sendFirstTestMessageDto', 'Required parameter "sendFirstTestMessageDto" was null or undefined when calling automationsTestDialogMessages().');
        }
        const queryParameters = {};
        if (requestParameters['sessionId'] != null) {
            queryParameters['session_id'] = requestParameters['sessionId'];
        }
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/test-dialog/messages`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.SendFirstTestMessageDtoToJSON)(requestParameters['sendFirstTestMessageDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.SendFirstTestMessageResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Сохраняет сообщение только в изолированном диалоге указанной сессии. Запуск зафиксированной тестовой версии происходит только при совпадении условия триггера.
     * Отправить первое сообщение в тестовый диалог автоматизации
     */
    async automationsTestDialogMessages(requestParameters, initOverrides) {
        const response = await this.automationsTestDialogMessagesRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Меняет только метаданные и аудирует операцию; черновик и исполняемая опубликованная версия не изменяются.
     * Переименовать или изменить описание автоматизации
     */
    async automationsUpdateRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling automationsUpdate().');
        }
        if (requestParameters['updateAutomationDto'] == null) {
            throw new runtime.RequiredError('updateAutomationDto', 'Required parameter "updateAutomationDto" was null or undefined when calling automationsUpdate().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))),
            method: 'PATCH',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.UpdateAutomationDtoToJSON)(requestParameters['updateAutomationDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationDetailResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Меняет только метаданные и аудирует операцию; черновик и исполняемая опубликованная версия не изменяются.
     * Переименовать или изменить описание автоматизации
     */
    async automationsUpdate(requestParameters, initOverrides) {
        const response = await this.automationsUpdateRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Применяет до 100 операций над узлами и связями в одной Mongo-транзакции. Для операций connect. Передайте source_node_id (откуда), target_node_id (куда) и source_port (выход исходного шага). У целевого шага вход один. Полей from_port и to_port нет. Используйте reply для ответа пользователя на сообщение с включённым ожиданием. Для условия ИИ используйте branch:<branch_id> с ID из config.ai_branches либо otherwise для резервной ветки. Перед соединением вызовите getAutomationNodes для исходного шага и скопируйте нужное значение из allowed_source_ports. Для обычного продолжения используйте next, если он есть в списке. Если ID шага уже занят, прочитайте этот шаг через getAutomationNodes. Если нужные настройки уже сохранены, пропустите создание. Для изменения используйте update_node с тем же node_id. Новый ID нужен только для отдельного шага. При повторе ID внутри одного пакета устраните повтор и отправьте исправленный пакет. Пример тела запроса для автоматизации «Для диалогов». Он добавляет вход по сегменту и сообщение, соединяет их и подключает существующий системный узел «Начало» к тому же сообщению. Подставьте реальный segment_id, текущую expected_draft_revision и ID системного узла вместо UUID, оканчивающегося на 0003. Для operation_id и новых node_id создайте свои UUID и сохраняйте их при повторе того же запроса. {\"operation_id\":\"550e8400-e29b-41d4-a716-446655440000\",\"expected_draft_revision\":1,\"operations\":[{\"kind\":\"add_node\",\"node_id\":\"550e8400-e29b-41d4-a716-446655440001\",\"node_type\":\"trigger.segment_entered\",\"name\":\"Вступление в сегмент\",\"config\":{\"segment_id\":\"507f1f77bcf86cd799439011\"}},{\"kind\":\"add_node\",\"node_id\":\"550e8400-e29b-41d4-a716-446655440002\",\"node_type\":\"action.message\",\"name\":\"Подтверждение регистрации\",\"config\":{\"message_text\":\"Вы зарегистрированы. До встречи!\",\"message_target_type\":\"current_context\"}},{\"kind\":\"connect\",\"source_node_id\":\"550e8400-e29b-41d4-a716-446655440001\",\"target_node_id\":\"550e8400-e29b-41d4-a716-446655440002\",\"source_port\":\"next\"},{\"kind\":\"connect\",\"source_node_id\":\"550e8400-e29b-41d4-a716-446655440003\",\"target_node_id\":\"550e8400-e29b-41d4-a716-446655440002\",\"source_port\":\"next\"}]} Для вложений в нескольких шагах получите их настройки через getAutomationNodes по списку node_ids. При передаче config в update_node он заменяется целиком. Сохраните исходные поля и нужные вложения. Для нового пакета используйте новый operation_id. Если ответ потерялся, повторите тот же пакет с тем же operation_id. Для шага action.message перенесите значение fileId из ответа импорта в config.message_attachments, например [{\"attachment_id\":\"550e8400-e29b-41d4-a716-446655440021\"}]. В каждом элементе допустимо только поле attachment_id. Пример для двух шагов с разными файлами {\"operation_id\":\"550e8400-e29b-41d4-a716-446655440010\",\"expected_draft_revision\":7,\"operations\":[{\"kind\":\"update_node\",\"node_id\":\"550e8400-e29b-41d4-a716-446655440011\",\"config\":{\"message_text\":\"Программа\",\"message_target_type\":\"current_context\",\"message_attachments\":[{\"attachment_id\":\"550e8400-e29b-41d4-a716-446655440021\"}]}},{\"kind\":\"update_node\",\"node_id\":\"550e8400-e29b-41d4-a716-446655440012\",\"config\":{\"message_text\":\"Расписание\",\"message_target_type\":\"current_context\",\"message_attachments\":[{\"attachment_id\":\"550e8400-e29b-41d4-a716-446655440022\"}]}}]} Для настройки шагов получите их config_schema и default_config через getNodeTypes с catalog_ids. MCP получает operation_id, draft_revision этой записи и generated_ids только для назначенных сервером UUID. Индекс в generated_ids начинается с нуля. HTTP без response возвращает схему, response=changes даёт изменения редактору. Успех означает, что весь пакет сохранён. Ошибка проверки отклоняет весь пакет, а при потере ответа повторяйте тот же запрос с прежним operation_id. Для новой схемы возьмите start_node_id из ответа на создание, добавьте дополнительные триггеры перед исполняемыми шагами, затем связи. Подключите каждый вход к первому шагу, если для него не задана отдельная ветка. После создания всех связей вызовите layoutAutomation с ревизией из ответа. Он компактно разместит весь граф по связям. Без position при создании используется временная сетка. При точечных правках существующей схемы сохраняйте её расположение. Полную раскладку запускайте по запросу пользователя.
     * Атомарно применить смысловые изменения черновика
     */
    async batchRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling batch().');
        }
        if (requestParameters['applyAutomationBatchDto'] == null) {
            throw new runtime.RequiredError('applyAutomationBatchDto', 'Required parameter "applyAutomationBatchDto" was null or undefined when calling batch().');
        }
        const queryParameters = {};
        if (requestParameters['response'] != null) {
            queryParameters['response'] = requestParameters['response'];
        }
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['xAutomationEditorSessionId'] != null) {
            headerParameters['x-automation-editor-session-id'] = String(requestParameters['xAutomationEditorSessionId']);
        }
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/batch`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.ApplyAutomationBatchDtoToJSON)(requestParameters['applyAutomationBatchDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.Batch200ResponseFromJSON)(jsonValue));
    }
    /**
     * Применяет до 100 операций над узлами и связями в одной Mongo-транзакции. Для операций connect. Передайте source_node_id (откуда), target_node_id (куда) и source_port (выход исходного шага). У целевого шага вход один. Полей from_port и to_port нет. Используйте reply для ответа пользователя на сообщение с включённым ожиданием. Для условия ИИ используйте branch:<branch_id> с ID из config.ai_branches либо otherwise для резервной ветки. Перед соединением вызовите getAutomationNodes для исходного шага и скопируйте нужное значение из allowed_source_ports. Для обычного продолжения используйте next, если он есть в списке. Если ID шага уже занят, прочитайте этот шаг через getAutomationNodes. Если нужные настройки уже сохранены, пропустите создание. Для изменения используйте update_node с тем же node_id. Новый ID нужен только для отдельного шага. При повторе ID внутри одного пакета устраните повтор и отправьте исправленный пакет. Пример тела запроса для автоматизации «Для диалогов». Он добавляет вход по сегменту и сообщение, соединяет их и подключает существующий системный узел «Начало» к тому же сообщению. Подставьте реальный segment_id, текущую expected_draft_revision и ID системного узла вместо UUID, оканчивающегося на 0003. Для operation_id и новых node_id создайте свои UUID и сохраняйте их при повторе того же запроса. {\"operation_id\":\"550e8400-e29b-41d4-a716-446655440000\",\"expected_draft_revision\":1,\"operations\":[{\"kind\":\"add_node\",\"node_id\":\"550e8400-e29b-41d4-a716-446655440001\",\"node_type\":\"trigger.segment_entered\",\"name\":\"Вступление в сегмент\",\"config\":{\"segment_id\":\"507f1f77bcf86cd799439011\"}},{\"kind\":\"add_node\",\"node_id\":\"550e8400-e29b-41d4-a716-446655440002\",\"node_type\":\"action.message\",\"name\":\"Подтверждение регистрации\",\"config\":{\"message_text\":\"Вы зарегистрированы. До встречи!\",\"message_target_type\":\"current_context\"}},{\"kind\":\"connect\",\"source_node_id\":\"550e8400-e29b-41d4-a716-446655440001\",\"target_node_id\":\"550e8400-e29b-41d4-a716-446655440002\",\"source_port\":\"next\"},{\"kind\":\"connect\",\"source_node_id\":\"550e8400-e29b-41d4-a716-446655440003\",\"target_node_id\":\"550e8400-e29b-41d4-a716-446655440002\",\"source_port\":\"next\"}]} Для вложений в нескольких шагах получите их настройки через getAutomationNodes по списку node_ids. При передаче config в update_node он заменяется целиком. Сохраните исходные поля и нужные вложения. Для нового пакета используйте новый operation_id. Если ответ потерялся, повторите тот же пакет с тем же operation_id. Для шага action.message перенесите значение fileId из ответа импорта в config.message_attachments, например [{\"attachment_id\":\"550e8400-e29b-41d4-a716-446655440021\"}]. В каждом элементе допустимо только поле attachment_id. Пример для двух шагов с разными файлами {\"operation_id\":\"550e8400-e29b-41d4-a716-446655440010\",\"expected_draft_revision\":7,\"operations\":[{\"kind\":\"update_node\",\"node_id\":\"550e8400-e29b-41d4-a716-446655440011\",\"config\":{\"message_text\":\"Программа\",\"message_target_type\":\"current_context\",\"message_attachments\":[{\"attachment_id\":\"550e8400-e29b-41d4-a716-446655440021\"}]}},{\"kind\":\"update_node\",\"node_id\":\"550e8400-e29b-41d4-a716-446655440012\",\"config\":{\"message_text\":\"Расписание\",\"message_target_type\":\"current_context\",\"message_attachments\":[{\"attachment_id\":\"550e8400-e29b-41d4-a716-446655440022\"}]}}]} Для настройки шагов получите их config_schema и default_config через getNodeTypes с catalog_ids. MCP получает operation_id, draft_revision этой записи и generated_ids только для назначенных сервером UUID. Индекс в generated_ids начинается с нуля. HTTP без response возвращает схему, response=changes даёт изменения редактору. Успех означает, что весь пакет сохранён. Ошибка проверки отклоняет весь пакет, а при потере ответа повторяйте тот же запрос с прежним operation_id. Для новой схемы возьмите start_node_id из ответа на создание, добавьте дополнительные триггеры перед исполняемыми шагами, затем связи. Подключите каждый вход к первому шагу, если для него не задана отдельная ветка. После создания всех связей вызовите layoutAutomation с ревизией из ответа. Он компактно разместит весь граф по связям. Без position при создании используется временная сетка. При точечных правках существующей схемы сохраняйте её расположение. Полную раскладку запускайте по запросу пользователя.
     * Атомарно применить смысловые изменения черновика
     */
    async batch(requestParameters, initOverrides) {
        const response = await this.batchRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Проверяет подключение и отсутствие подтверждённой доставки. Создаёт одну задачу в существующей очереди Runner. Не перезапускает процесс целиком и не снимает паузы.
     * Повторить выбранный шаг отправки после восстановления канала
     */
    async channelsDeliveryRecoveryRetryRaw(requestParameters, initOverrides) {
        if (requestParameters['channelId'] == null) {
            throw new runtime.RequiredError('channelId', 'Required parameter "channelId" was null or undefined when calling channelsDeliveryRecoveryRetry().');
        }
        if (requestParameters['incidentId'] == null) {
            throw new runtime.RequiredError('incidentId', 'Required parameter "incidentId" was null or undefined when calling channelsDeliveryRecoveryRetry().');
        }
        const queryParameters = {};
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/channels/{channelId}/delivery-recovery/{incidentId}/retry`.replace(`{${"channelId"}}`, encodeURIComponent(String(requestParameters['channelId']))).replace(`{${"incidentId"}}`, encodeURIComponent(String(requestParameters['incidentId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.RetryAutomationTaskResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Проверяет подключение и отсутствие подтверждённой доставки. Создаёт одну задачу в существующей очереди Runner. Не перезапускает процесс целиком и не снимает паузы.
     * Повторить выбранный шаг отправки после восстановления канала
     */
    async channelsDeliveryRecoveryRetry(requestParameters, initOverrides) {
        const response = await this.channelsDeliveryRecoveryRetryRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Снимает указанное назначение, останавливает его незавершённые запуски и отключает старые кнопки.
     * Исключить из автоматизации в диалоге
     */
    async deleteDialogsAssignmentsRaw(requestParameters, initOverrides) {
        if (requestParameters['dialogId'] == null) {
            throw new runtime.RequiredError('dialogId', 'Required parameter "dialogId" was null or undefined when calling deleteDialogsAssignments().');
        }
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling deleteDialogsAssignments().');
        }
        if (requestParameters['generation'] == null) {
            throw new runtime.RequiredError('generation', 'Required parameter "generation" was null or undefined when calling deleteDialogsAssignments().');
        }
        const queryParameters = {};
        if (requestParameters['generation'] != null) {
            queryParameters['generation'] = requestParameters['generation'];
        }
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_dialogs"]], ["oauth2-user", ["can_manage_dialogs"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/dialogs/{dialogId}/assignments/{automationId}`.replace(`{${"dialogId"}}`, encodeURIComponent(String(requestParameters['dialogId']))).replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))),
            method: 'DELETE',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.VoidApiResponse(response);
    }
    /**
     * Снимает указанное назначение, останавливает его незавершённые запуски и отключает старые кнопки.
     * Исключить из автоматизации в диалоге
     */
    async deleteDialogsAssignments(requestParameters, initOverrides) {
        await this.deleteDialogsAssignmentsRaw(requestParameters, initOverrides);
    }
    /**
     * Позволяет разъединить шаги автоматизации в черновике. Удаляется один переход. Оба шага, остальные связи, опубликованная версия и текущие запуски сохраняются.
     * Удалить связь между шагами
     */
    async deleteEdgesRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling deleteEdges().');
        }
        if (requestParameters['edgeId'] == null) {
            throw new runtime.RequiredError('edgeId', 'Required parameter "edgeId" was null or undefined when calling deleteEdges().');
        }
        if (requestParameters['deleteAutomationEdgeDto'] == null) {
            throw new runtime.RequiredError('deleteAutomationEdgeDto', 'Required parameter "deleteAutomationEdgeDto" was null or undefined when calling deleteEdges().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['xAutomationEditorSessionId'] != null) {
            headerParameters['x-automation-editor-session-id'] = String(requestParameters['xAutomationEditorSessionId']);
        }
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/edges/{edgeId}`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))).replace(`{${"edgeId"}}`, encodeURIComponent(String(requestParameters['edgeId']))),
            method: 'DELETE',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.DeleteAutomationEdgeDtoToJSON)(requestParameters['deleteAutomationEdgeDto']),
        }, initOverrides);
        return new runtime.VoidApiResponse(response);
    }
    /**
     * Позволяет разъединить шаги автоматизации в черновике. Удаляется один переход. Оба шага, остальные связи, опубликованная версия и текущие запуски сохраняются.
     * Удалить связь между шагами
     */
    async deleteEdges(requestParameters, initOverrides) {
        await this.deleteEdgesRaw(requestParameters, initOverrides);
    }
    /**
     * Удаляет узел автоматизации и все его входящие и исходящие связи в черновике. Опубликованная версия не меняется.
     * Удалить шаг автоматизации вместе со связями
     */
    async deleteNodesRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling deleteNodes().');
        }
        if (requestParameters['nodeId'] == null) {
            throw new runtime.RequiredError('nodeId', 'Required parameter "nodeId" was null or undefined when calling deleteNodes().');
        }
        if (requestParameters['deleteAutomationNodeDto'] == null) {
            throw new runtime.RequiredError('deleteAutomationNodeDto', 'Required parameter "deleteAutomationNodeDto" was null or undefined when calling deleteNodes().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['xAutomationEditorSessionId'] != null) {
            headerParameters['x-automation-editor-session-id'] = String(requestParameters['xAutomationEditorSessionId']);
        }
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/nodes/{nodeId}`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))).replace(`{${"nodeId"}}`, encodeURIComponent(String(requestParameters['nodeId']))),
            method: 'DELETE',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.DeleteAutomationNodeDtoToJSON)(requestParameters['deleteAutomationNodeDto']),
        }, initOverrides);
        return new runtime.VoidApiResponse(response);
    }
    /**
     * Удаляет узел автоматизации и все его входящие и исходящие связи в черновике. Опубликованная версия не меняется.
     * Удалить шаг автоматизации вместе со связями
     */
    async deleteNodes(requestParameters, initOverrides) {
        await this.deleteNodesRaw(requestParameters, initOverrides);
    }
    /**
     * Атомарно переводит ожидающую сессию в состояние cancelled. Уже совпавшая или завершённая сессия остаётся без изменений.
     * Отменить ожидание тестового события
     */
    async deleteTestTriggerSessionsRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling deleteTestTriggerSessions().');
        }
        if (requestParameters['sessionId'] == null) {
            throw new runtime.RequiredError('sessionId', 'Required parameter "sessionId" was null or undefined when calling deleteTestTriggerSessions().');
        }
        const queryParameters = {};
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/test-trigger-sessions/{sessionId}`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))).replace(`{${"sessionId"}}`, encodeURIComponent(String(requestParameters['sessionId']))),
            method: 'DELETE',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationTriggerTestSessionResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Атомарно переводит ожидающую сессию в состояние cancelled. Уже совпавшая или завершённая сессия остаётся без изменений.
     * Отменить ожидание тестового события
     */
    async deleteTestTriggerSessions(requestParameters, initOverrides) {
        const response = await this.deleteTestTriggerSessionsRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Запрашивает рабочий запуск опубликованной автоматизации в указанном диалоге. Действующее назначение не запускается повторно.
     * Добавить диалог в автоматизацию с выбранного шага
     */
    async dialogsAssignmentsRaw(requestParameters, initOverrides) {
        if (requestParameters['dialogId'] == null) {
            throw new runtime.RequiredError('dialogId', 'Required parameter "dialogId" was null or undefined when calling dialogsAssignments().');
        }
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling dialogsAssignments().');
        }
        if (requestParameters['startDialogAssignmentDto'] == null) {
            throw new runtime.RequiredError('startDialogAssignmentDto', 'Required parameter "startDialogAssignmentDto" was null or undefined when calling dialogsAssignments().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_dialogs", "can_manage_automations"]], ["oauth2-user", ["can_manage_dialogs", "can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/dialogs/{dialogId}/assignments/{automationId}`.replace(`{${"dialogId"}}`, encodeURIComponent(String(requestParameters['dialogId']))).replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.StartDialogAssignmentDtoToJSON)(requestParameters['startDialogAssignmentDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.StartDialogAssignmentResultDtoFromJSON)(jsonValue));
    }
    /**
     * Запрашивает рабочий запуск опубликованной автоматизации в указанном диалоге. Действующее назначение не запускается повторно.
     * Добавить диалог в автоматизацию с выбранного шага
     */
    async dialogsAssignments(requestParameters, initOverrides) {
        const response = await this.dialogsAssignmentsRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Передайте source_node_id (откуда), target_node_id (куда) и source_port (выход исходного шага). У целевого шага вход один. Полей from_port и to_port нет. Используйте reply для ответа пользователя на сообщение с включённым ожиданием. Для условия ИИ используйте branch:<branch_id> с ID из config.ai_branches либо otherwise для резервной ветки. Перед соединением вызовите getAutomationNodes для исходного шага и скопируйте нужное значение из allowed_source_ports. Для обычного продолжения используйте next, если он есть в списке. При повторе запроса передайте тот же operation_id. Проверка и публикация черновика выявляют недопустимые ветви и циклы. Источники запуска нельзя соединять друг с другом. По умолчанию соедините выход next узла «Начало» и каждого дополнительного триггера с первым действием, если пользователь не задал отдельные ветки.
     * Добавить связь между шагами автоматизации
     */
    async edgesRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling edges().');
        }
        if (requestParameters['createAutomationEdgeDto'] == null) {
            throw new runtime.RequiredError('createAutomationEdgeDto', 'Required parameter "createAutomationEdgeDto" was null or undefined when calling edges().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['xAutomationEditorSessionId'] != null) {
            headerParameters['x-automation-editor-session-id'] = String(requestParameters['xAutomationEditorSessionId']);
        }
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/edges`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.CreateAutomationEdgeDtoToJSON)(requestParameters['createAutomationEdgeDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationEdgeResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Передайте source_node_id (откуда), target_node_id (куда) и source_port (выход исходного шага). У целевого шага вход один. Полей from_port и to_port нет. Используйте reply для ответа пользователя на сообщение с включённым ожиданием. Для условия ИИ используйте branch:<branch_id> с ID из config.ai_branches либо otherwise для резервной ветки. Перед соединением вызовите getAutomationNodes для исходного шага и скопируйте нужное значение из allowed_source_ports. Для обычного продолжения используйте next, если он есть в списке. При повторе запроса передайте тот же operation_id. Проверка и публикация черновика выявляют недопустимые ветви и циклы. Источники запуска нельзя соединять друг с другом. По умолчанию соедините выход next узла «Начало» и каждого дополнительного триггера с первым действием, если пользователь не задал отдельные ветки.
     * Добавить связь между шагами автоматизации
     */
    async edges(requestParameters, initOverrides) {
        const response = await this.edgesRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Чистая проверка тем же mathjs-вычислителем, что используется в шаге изменения переменной. evaluate=false проверяет синтаксис и возвращает ссылки variables[].reference. evaluate=true вычисляет только на переданных пробных значениях; отсутствующие значения считаются null. Не запускает сценарий, не читает и не изменяет реальные переменные, не вызывает ИИ. result_type показывает тип результата. При ошибке valid=false и error содержит пояснение.
     * Проверить и вычислить формулу на пробных значениях
     */
    async formulaPreviewRaw(requestParameters, initOverrides) {
        if (requestParameters['projectId'] == null) {
            throw new runtime.RequiredError('projectId', 'Required parameter "projectId" was null or undefined when calling formulaPreview().');
        }
        if (requestParameters['automationFormulaPreviewDto'] == null) {
            throw new runtime.RequiredError('automationFormulaPreviewDto', 'Required parameter "automationFormulaPreviewDto" was null or undefined when calling formulaPreview().');
        }
        const queryParameters = {};
        if (requestParameters['projectId'] != null) {
            queryParameters['project_id'] = requestParameters['projectId'];
        }
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/formula-preview`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.AutomationFormulaPreviewDtoToJSON)(requestParameters['automationFormulaPreviewDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationFormulaPreviewResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Чистая проверка тем же mathjs-вычислителем, что используется в шаге изменения переменной. evaluate=false проверяет синтаксис и возвращает ссылки variables[].reference. evaluate=true вычисляет только на переданных пробных значениях; отсутствующие значения считаются null. Не запускает сценарий, не читает и не изменяет реальные переменные, не вызывает ИИ. result_type показывает тип результата. При ошибке valid=false и error содержит пояснение.
     * Проверить и вычислить формулу на пробных значениях
     */
    async formulaPreview(requestParameters, initOverrides) {
        const response = await this.formulaPreviewRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает подтверждённые файлы, которые можно использовать в шагах указанной автоматизации.
     * Получить вложения автоматизации для редактора
     */
    async getAttachmentsRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling getAttachments().');
        }
        const queryParameters = {};
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/attachments`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))),
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationAttachmentsResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает подтверждённые файлы, которые можно использовать в шагах указанной автоматизации.
     * Получить вложения автоматизации для редактора
     */
    async getAttachments(requestParameters, initOverrides) {
        const response = await this.getAttachmentsRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает сводку ошибок и процессов выбранной автоматизации, для которых требуется действие пользователя.
     * Ошибки и процессы автоматизации, требующие внимания
     */
    async getAttentionRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling getAttention().');
        }
        const queryParameters = {};
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/attention`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))),
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationAttentionSummaryDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает сводку ошибок и процессов выбранной автоматизации, для которых требуется действие пользователя.
     * Ошибки и процессы автоматизации, требующие внимания
     */
    async getAttention(requestParameters, initOverrides) {
        const response = await this.getAttentionRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает до десяти автоматизаций проекта, которые вызывают эту точку входа в текущей опубликованной версии. Черновики и предыдущие версии не учитываются. Если есть другие вызовы, has_more равно true.
     * Проверить использование точки входа перед удалением
     */
    async getCallEntriesCallersRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling getCallEntriesCallers().');
        }
        if (requestParameters['entryId'] == null) {
            throw new runtime.RequiredError('entryId', 'Required parameter "entryId" was null or undefined when calling getCallEntriesCallers().');
        }
        const queryParameters = {};
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/call-entries/{entryId}/callers`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))).replace(`{${"entryId"}}`, encodeURIComponent(String(requestParameters['entryId']))),
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationEntryCallersDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает до десяти автоматизаций проекта, которые вызывают эту точку входа в текущей опубликованной версии. Черновики и предыдущие версии не учитываются. Если есть другие вызовы, has_more равно true.
     * Проверить использование точки входа перед удалением
     */
    async getCallEntriesCallers(requestParameters, initOverrides) {
        const response = await this.getCallEntriesCallersRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Показывает активные ошибки этого канала. История диалогов не сканируется, тестовые и отменённые процессы исключены.
     * Неотправленные сообщения автоматизаций из-за подключения канала
     */
    async getChannelsDeliveryRecoveryRaw(requestParameters, initOverrides) {
        if (requestParameters['channelId'] == null) {
            throw new runtime.RequiredError('channelId', 'Required parameter "channelId" was null or undefined when calling getChannelsDeliveryRecovery().');
        }
        const queryParameters = {};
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
            path: `/api/automations/channels/{channelId}/delivery-recovery`.replace(`{${"channelId"}}`, encodeURIComponent(String(requestParameters['channelId']))),
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.ChannelDeliveryRecoveryPageDtoFromJSON)(jsonValue));
    }
    /**
     * Показывает активные ошибки этого канала. История диалогов не сканируется, тестовые и отменённые процессы исключены.
     * Неотправленные сообщения автоматизаций из-за подключения канала
     */
    async getChannelsDeliveryRecovery(requestParameters, initOverrides) {
        const response = await this.getChannelsDeliveryRecoveryRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Показывает действующие назначения, включая завершённые сценарии, до исключения контакта.
     * Назначенные автоматизации диалога
     */
    async getDialogsAssignmentsRaw(requestParameters, initOverrides) {
        if (requestParameters['dialogId'] == null) {
            throw new runtime.RequiredError('dialogId', 'Required parameter "dialogId" was null or undefined when calling getDialogsAssignments().');
        }
        const queryParameters = {};
        if (requestParameters['after'] != null) {
            queryParameters['after'] = requestParameters['after'];
        }
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/dialogs/{dialogId}/assignments`.replace(`{${"dialogId"}}`, encodeURIComponent(String(requestParameters['dialogId']))),
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.DialogAutomationAssignmentsDtoFromJSON)(jsonValue));
    }
    /**
     * Показывает действующие назначения, включая завершённые сценарии, до исключения контакта.
     * Назначенные автоматизации диалога
     */
    async getDialogsAssignments(requestParameters, initOverrides) {
        const response = await this.getDialogsAssignmentsRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает новые процессы первыми и добавляет название связанной автоматизации.
     * Получить процессы автоматизаций в диалоге
     */
    async getDialogsRunsRaw(requestParameters, initOverrides) {
        if (requestParameters['dialogId'] == null) {
            throw new runtime.RequiredError('dialogId', 'Required parameter "dialogId" was null or undefined when calling getDialogsRuns().');
        }
        const queryParameters = {};
        if (requestParameters['runId'] != null) {
            queryParameters['run_id'] = requestParameters['runId'];
        }
        if (requestParameters['contactId'] != null) {
            queryParameters['contact_id'] = requestParameters['contactId'];
        }
        if (requestParameters['status'] != null) {
            queryParameters['status'] = requestParameters['status'];
        }
        if (requestParameters['state'] != null) {
            queryParameters['state'] = requestParameters['state'];
        }
        if (requestParameters['isTest'] != null) {
            queryParameters['is_test'] = requestParameters['isTest'];
        }
        if (requestParameters['startedAfter'] != null) {
            queryParameters['started_after'] = requestParameters['startedAfter'].toISOString();
        }
        if (requestParameters['startedBefore'] != null) {
            queryParameters['started_before'] = requestParameters['startedBefore'].toISOString();
        }
        if (requestParameters['sourceEventId'] != null) {
            queryParameters['source_event_id'] = requestParameters['sourceEventId'];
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
            path: `/api/automations/dialogs/{dialogId}/runs`.replace(`{${"dialogId"}}`, encodeURIComponent(String(requestParameters['dialogId']))),
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.DialogAutomationRunsResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает новые процессы первыми и добавляет название связанной автоматизации.
     * Получить процессы автоматизаций в диалоге
     */
    async getDialogsRuns(requestParameters, initOverrides) {
        const response = await this.getDialogsRunsRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Общий справочник для интерфейса и MCP. Только перечисленные функции и операции поддерживаются. Для action.set_variable задайте variable_operation=formula, variable_formula и variable_value_type, удалите variable_value. Переменные записываются без {{ }}: number(run.year). Перед сохранением проверьте выражение через previewFormula. Обычный variable_value не вычисляет формулы.
     * Получить функции и примеры формул изменения переменной
     */
    async getFormulaCatalogRaw(requestParameters, initOverrides) {
        if (requestParameters['projectId'] == null) {
            throw new runtime.RequiredError('projectId', 'Required parameter "projectId" was null or undefined when calling getFormulaCatalog().');
        }
        const queryParameters = {};
        if (requestParameters['projectId'] != null) {
            queryParameters['project_id'] = requestParameters['projectId'];
        }
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/formula-catalog`,
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationFormulaCatalogDtoFromJSON)(jsonValue));
    }
    /**
     * Общий справочник для интерфейса и MCP. Только перечисленные функции и операции поддерживаются. Для action.set_variable задайте variable_operation=formula, variable_formula и variable_value_type, удалите variable_value. Переменные записываются без {{ }}: number(run.year). Перед сохранением проверьте выражение через previewFormula. Обычный variable_value не вычисляет формулы.
     * Получить функции и примеры формул изменения переменной
     */
    async getFormulaCatalog(requestParameters, initOverrides) {
        const response = await this.getFormulaCatalogRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает доступные воронки проекта и их этапы для настройки шагов автоматизации.
     * Получить воронки и этапы для шагов автоматизации
     */
    async getFunnelOptionsRaw(requestParameters, initOverrides) {
        if (requestParameters['projectId'] == null) {
            throw new runtime.RequiredError('projectId', 'Required parameter "projectId" was null or undefined when calling getFunnelOptions().');
        }
        const queryParameters = {};
        if (requestParameters['projectId'] != null) {
            queryParameters['project_id'] = requestParameters['projectId'];
        }
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/funnel-options`,
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.FunnelOptionsResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает доступные воронки проекта и их этапы для настройки шагов автоматизации.
     * Получить воронки и этапы для шагов автоматизации
     */
    async getFunnelOptions(requestParameters, initOverrides) {
        const response = await this.getFunnelOptionsRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает смысловые nodes/edges черновика или опубликованной версии без React Flow JSON. Для выборочного чтения сначала используйте searchAutomationNodes, затем getAutomationNodes: они не загружают весь граф в контекст. После создания ID системного шага «Начало» уже есть в start_node_id ответа на создание.
     * Получить нормализованный граф
     */
    async getGraphRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling getGraph().');
        }
        const queryParameters = {};
        if (requestParameters['view'] != null) {
            queryParameters['view'] = requestParameters['view'];
        }
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/graph`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))),
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationGraphResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает смысловые nodes/edges черновика или опубликованной версии без React Flow JSON. Для выборочного чтения сначала используйте searchAutomationNodes, затем getAutomationNodes: они не загружают весь граф в контекст. После создания ID системного шага «Начало» уже есть в start_node_id ответа на создание.
     * Получить нормализованный граф
     */
    async getGraph(requestParameters, initOverrides) {
        const response = await this.getGraphRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает статус операции текущего автора и количество найденных, решённых и пропущенных ошибок.
     * Получить прогресс массового закрытия ошибок автоматизации
     */
    async getIncidentResolutionsRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling getIncidentResolutions().');
        }
        if (requestParameters['operationId'] == null) {
            throw new runtime.RequiredError('operationId', 'Required parameter "operationId" was null or undefined when calling getIncidentResolutions().');
        }
        const queryParameters = {};
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/incident-resolutions/{operationId}`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))).replace(`{${"operationId"}}`, encodeURIComponent(String(requestParameters['operationId']))),
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationIncidentResolutionDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает статус операции текущего автора и количество найденных, решённых и пропущенных ошибок.
     * Получить прогресс массового закрытия ошибок автоматизации
     */
    async getIncidentResolutions(requestParameters, initOverrides) {
        const response = await this.getIncidentResolutionsRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает параметры и схему настройки выбранных типов шагов. Для шага «Изменить строку таблицы» передайте catalog_ids=[\"action.table_write\"]. В ответе config_schema с обязательными полями и форматами, default_config для начальной настройки и именованные выходы. Без catalog_ids в MCP возвращается краткая страница каталога. Для продолжения передайте next_cursor в cursor.
     * Получить каталог типов шагов и схему параметров шага
     */
    async getNodeTypesRaw(requestParameters, initOverrides) {
        if (requestParameters['projectId'] == null) {
            throw new runtime.RequiredError('projectId', 'Required parameter "projectId" was null or undefined when calling getNodeTypes().');
        }
        const queryParameters = {};
        if (requestParameters['projectId'] != null) {
            queryParameters['project_id'] = requestParameters['projectId'];
        }
        if (requestParameters['response'] != null) {
            queryParameters['response'] = requestParameters['response'];
        }
        if (requestParameters['cursor'] != null) {
            queryParameters['cursor'] = requestParameters['cursor'];
        }
        if (requestParameters['catalogIds'] != null) {
            queryParameters['catalog_ids'] = requestParameters['catalogIds'];
        }
        if (requestParameters['automationType'] != null) {
            queryParameters['automation_type'] = requestParameters['automationType'];
        }
        if (requestParameters['timezone'] != null) {
            queryParameters['timezone'] = requestParameters['timezone'];
        }
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/node-types`,
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.GetNodeTypes200ResponseFromJSON)(jsonValue));
    }
    /**
     * Возвращает параметры и схему настройки выбранных типов шагов. Для шага «Изменить строку таблицы» передайте catalog_ids=[\"action.table_write\"]. В ответе config_schema с обязательными полями и форматами, default_config для начальной настройки и именованные выходы. Без catalog_ids в MCP возвращается краткая страница каталога. Для продолжения передайте next_cursor в cursor.
     * Получить каталог типов шагов и схему параметров шага
     */
    async getNodeTypes(requestParameters, initOverrides) {
        const response = await this.getNodeTypesRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Читает полные настройки до 20 шагов по UUID без загрузки остальных шагов. Поле allowed_source_ports содержит точные значения source_port для новых связей. ID шагов можно получить через searchAutomationNodes. Передайте expected_revision из поиска, чтобы не смешивать версии. include_edges добавляет ограниченную страницу входящих и исходящих связей; соседние шаги читаются отдельным запросом по ID из связей. Отсутствующие ID перечисляются в missing_node_ids.
     * Получить выбранные шаги автоматизации и их связи
     */
    async getNodesRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling getNodes().');
        }
        if (requestParameters['nodeIds'] == null) {
            throw new runtime.RequiredError('nodeIds', 'Required parameter "nodeIds" was null or undefined when calling getNodes().');
        }
        const queryParameters = {};
        if (requestParameters['view'] != null) {
            queryParameters['view'] = requestParameters['view'];
        }
        if (requestParameters['expectedRevision'] != null) {
            queryParameters['expected_revision'] = requestParameters['expectedRevision'];
        }
        if (requestParameters['nodeIds'] != null) {
            queryParameters['node_ids'] = requestParameters['nodeIds'];
        }
        if (requestParameters['includeEdges'] != null) {
            queryParameters['include_edges'] = requestParameters['includeEdges'];
        }
        if (requestParameters['edgesLimit'] != null) {
            queryParameters['edges_limit'] = requestParameters['edgesLimit'];
        }
        if (requestParameters['edgesCursor'] != null) {
            queryParameters['edges_cursor'] = requestParameters['edgesCursor'];
        }
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/nodes`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))),
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationNodesResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Читает полные настройки до 20 шагов по UUID без загрузки остальных шагов. Поле allowed_source_ports содержит точные значения source_port для новых связей. ID шагов можно получить через searchAutomationNodes. Передайте expected_revision из поиска, чтобы не смешивать версии. include_edges добавляет ограниченную страницу входящих и исходящих связей; соседние шаги читаются отдельным запросом по ID из связей. Отсутствующие ID перечисляются в missing_node_ids.
     * Получить выбранные шаги автоматизации и их связи
     */
    async getNodes(requestParameters, initOverrides) {
        const response = await this.getNodesRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает сохранённый пример для выбора полей ответа в редакторе. Пример общий для проекта и не входит в настройки выполнения шага.
     * Получить пример JSON-ответа HTTP-шага
     */
    async getNodesHttpResponseSampleRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling getNodesHttpResponseSample().');
        }
        if (requestParameters['nodeId'] == null) {
            throw new runtime.RequiredError('nodeId', 'Required parameter "nodeId" was null or undefined when calling getNodesHttpResponseSample().');
        }
        const queryParameters = {};
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/nodes/{nodeId}/http-response-sample`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))).replace(`{${"nodeId"}}`, encodeURIComponent(String(requestParameters['nodeId']))),
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationHttpResponseSampleDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает сохранённый пример для выбора полей ответа в редакторе. Пример общий для проекта и не входит в настройки выполнения шага.
     * Получить пример JSON-ответа HTTP-шага
     */
    async getNodesHttpResponseSample(requestParameters, initOverrides) {
        const response = await this.getNodesHttpResponseSampleRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * В одной автоматизации ищет существующие шаги по части названия или текста сообщения (search) и по типам (types). Для поиска шага «Изменить строку таблицы» по типу передайте types=[\"action.table_write\"]. Возвращает ID, название, тип, ревизию и курсор. node_ids ограничивает поиск точными UUID. Полные настройки доступны через getAutomationNodes с node_ids и expected_revision из ответа. Для обзора схемы используйте getGraph.
     * Найти шаг автоматизации по ID, типу, названию или тексту
     */
    async getNodesSearchRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling getNodesSearch().');
        }
        const queryParameters = {};
        if (requestParameters['view'] != null) {
            queryParameters['view'] = requestParameters['view'];
        }
        if (requestParameters['expectedRevision'] != null) {
            queryParameters['expected_revision'] = requestParameters['expectedRevision'];
        }
        if (requestParameters['messageSourcesOnly'] != null) {
            queryParameters['message_sources_only'] = requestParameters['messageSourcesOnly'];
        }
        if (requestParameters['nodeIds'] != null) {
            queryParameters['node_ids'] = requestParameters['nodeIds'];
        }
        if (requestParameters['search'] != null) {
            queryParameters['search'] = requestParameters['search'];
        }
        if (requestParameters['types'] != null) {
            queryParameters['types'] = requestParameters['types'];
        }
        if (requestParameters['limit'] != null) {
            queryParameters['limit'] = requestParameters['limit'];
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
            path: `/api/automations/{automationId}/nodes/search`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))),
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationNodeSearchResponseDtoFromJSON)(jsonValue));
    }
    /**
     * В одной автоматизации ищет существующие шаги по части названия или текста сообщения (search) и по типам (types). Для поиска шага «Изменить строку таблицы» по типу передайте types=[\"action.table_write\"]. Возвращает ID, название, тип, ревизию и курсор. node_ids ограничивает поиск точными UUID. Полные настройки доступны через getAutomationNodes с node_ids и expected_revision из ответа. Для обзора схемы используйте getGraph.
     * Найти шаг автоматизации по ID, типу, названию или тексту
     */
    async getNodesSearch(requestParameters, initOverrides) {
        const response = await this.getNodesSearchRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Используется при reconnect; после compaction клиент заново получает snapshot графа.
     * Получить операции после sequence
     */
    async getOperationsRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling getOperations().');
        }
        const queryParameters = {};
        if (requestParameters['afterSequence'] != null) {
            queryParameters['after_sequence'] = requestParameters['afterSequence'];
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
            path: `/api/automations/{automationId}/operations`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))),
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationOperationsResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Используется при reconnect; после compaction клиент заново получает snapshot графа.
     * Получить операции после sequence
     */
    async getOperations(requestParameters, initOverrides) {
        const response = await this.getOperationsRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает группы и активных операторов проекта для настройки передачи и проверки назначения. Доступ оператора к конкретному диалогу проверяется при выполнении шага.
     * Получить операторов и группы для шагов автоматизации
     */
    async getOperatorOptionsRaw(requestParameters, initOverrides) {
        if (requestParameters['projectId'] == null) {
            throw new runtime.RequiredError('projectId', 'Required parameter "projectId" was null or undefined when calling getOperatorOptions().');
        }
        const queryParameters = {};
        if (requestParameters['projectId'] != null) {
            queryParameters['project_id'] = requestParameters['projectId'];
        }
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/operator-options`,
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationOperatorOptionsDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает группы и активных операторов проекта для настройки передачи и проверки назначения. Доступ оператора к конкретному диалогу проверяется при выполнении шага.
     * Получить операторов и группы для шагов автоматизации
     */
    async getOperatorOptions(requestParameters, initOverrides) {
        const response = await this.getOperatorOptionsRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Страница метаданных с поиском и выборкой по ID. При выборе по ID включает названия опубликованных точек входа. Не вычисляет неопубликованные изменения.
     * Выбрать автоматизации проекта
     */
    async getOptionsRaw(requestParameters, initOverrides) {
        if (requestParameters['projectId'] == null) {
            throw new runtime.RequiredError('projectId', 'Required parameter "projectId" was null or undefined when calling getOptions().');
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
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/options`,
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationOptionsResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Страница метаданных с поиском и выборкой по ID. При выборе по ID включает названия опубликованных точек входа. Не вычисляет неопубликованные изменения.
     * Выбрать автоматизации проекта
     */
    async getOptions(requestParameters, initOverrides) {
        const response = await this.getOptionsRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает данные выбранных запусков для отображения ссылок на процессы автоматизации.
     * Получить названия и состояния запусков проекта
     */
    async getRunReferencesRaw(requestParameters, initOverrides) {
        if (requestParameters['projectId'] == null) {
            throw new runtime.RequiredError('projectId', 'Required parameter "projectId" was null or undefined when calling getRunReferences().');
        }
        const queryParameters = {};
        if (requestParameters['projectId'] != null) {
            queryParameters['project_id'] = requestParameters['projectId'];
        }
        if (requestParameters['runId'] != null) {
            queryParameters['run_id'] = requestParameters['runId'];
        }
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/run-references`,
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => jsonValue.map(index_1.ProjectReferenceDtoFromJSON));
    }
    /**
     * Возвращает данные выбранных запусков для отображения ссылок на процессы автоматизации.
     * Получить названия и состояния запусков проекта
     */
    async getRunReferences(requestParameters, initOverrides) {
        const response = await this.getRunReferencesRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Показывает процессы автоматизации постранично. Историю запусков можно отфильтровать по состоянию, времени старта, контакту или диалогу. Для активных запусков укажите state=active.
     * Получить список запусков автоматизации
     */
    async getRunsRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling getRuns().');
        }
        const queryParameters = {};
        if (requestParameters['requiresAttention'] != null) {
            queryParameters['requires_attention'] = requestParameters['requiresAttention'];
        }
        if (requestParameters['incidentNodeId'] != null) {
            queryParameters['incident_node_id'] = requestParameters['incidentNodeId'];
        }
        if (requestParameters['runId'] != null) {
            queryParameters['run_id'] = requestParameters['runId'];
        }
        if (requestParameters['contactId'] != null) {
            queryParameters['contact_id'] = requestParameters['contactId'];
        }
        if (requestParameters['dialogId'] != null) {
            queryParameters['dialog_id'] = requestParameters['dialogId'];
        }
        if (requestParameters['status'] != null) {
            queryParameters['status'] = requestParameters['status'];
        }
        if (requestParameters['state'] != null) {
            queryParameters['state'] = requestParameters['state'];
        }
        if (requestParameters['isTest'] != null) {
            queryParameters['is_test'] = requestParameters['isTest'];
        }
        if (requestParameters['startedAfter'] != null) {
            queryParameters['started_after'] = requestParameters['startedAfter'].toISOString();
        }
        if (requestParameters['startedBefore'] != null) {
            queryParameters['started_before'] = requestParameters['startedBefore'].toISOString();
        }
        if (requestParameters['sourceEventId'] != null) {
            queryParameters['source_event_id'] = requestParameters['sourceEventId'];
        }
        if (requestParameters['cursor'] != null) {
            queryParameters['cursor'] = requestParameters['cursor'];
        }
        if (requestParameters['knownTotal'] != null) {
            queryParameters['known_total'] = requestParameters['knownTotal'];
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
            path: `/api/automations/{automationId}/runs`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))),
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationRunsResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Показывает процессы автоматизации постранично. Историю запусков можно отфильтровать по состоянию, времени старта, контакту или диалогу. Для активных запусков укажите state=active.
     * Получить список запусков автоматизации
     */
    async getRuns(requestParameters, initOverrides) {
        const response = await this.getRunsRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает процесс и его шаги, включая попытки, аренды, время готовности и статус каждого шага.
     * Получить историю выполнения одного запуска автоматизации и статусы его шагов
     */
    async getRuns2Raw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling getRuns2().');
        }
        if (requestParameters['runId'] == null) {
            throw new runtime.RequiredError('runId', 'Required parameter "runId" was null or undefined when calling getRuns2().');
        }
        const queryParameters = {};
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/runs/{runId}`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))).replace(`{${"runId"}}`, encodeURIComponent(String(requestParameters['runId']))),
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationRunDetailResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает процесс и его шаги, включая попытки, аренды, время готовности и статус каждого шага.
     * Получить историю выполнения одного запуска автоматизации и статусы его шагов
     */
    async getRuns2(requestParameters, initOverrides) {
        const response = await this.getRuns2Raw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает состояние, последнее проверенное событие и результат запуска зафиксированной тестовой версии.
     * Получить состояние сессии проверки триггера
     */
    async getTestTriggerSessionsRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling getTestTriggerSessions().');
        }
        if (requestParameters['sessionId'] == null) {
            throw new runtime.RequiredError('sessionId', 'Required parameter "sessionId" was null or undefined when calling getTestTriggerSessions().');
        }
        const queryParameters = {};
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/test-trigger-sessions/{sessionId}`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))).replace(`{${"sessionId"}}`, encodeURIComponent(String(requestParameters['sessionId']))),
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationTriggerTestSessionResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает состояние, последнее проверенное событие и результат запуска зафиксированной тестовой версии.
     * Получить состояние сессии проверки триггера
     */
    async getTestTriggerSessions(requestParameters, initOverrides) {
        const response = await this.getTestTriggerSessionsRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает последнюю сохранённую сессию проверки триггера для этой автоматизации и текущего пользователя либо null, если сессий ещё нет.
     * Получить последнюю сессию проверки триггера текущего пользователя
     */
    async getTestTriggerSessionsCurrentRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling getTestTriggerSessionsCurrent().');
        }
        const queryParameters = {};
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/test-trigger-sessions/current`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))),
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationTriggerTestSessionResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает последнюю сохранённую сессию проверки триггера для этой автоматизации и текущего пользователя либо null, если сессий ещё нет.
     * Получить последнюю сессию проверки триггера текущего пользователя
     */
    async getTestTriggerSessionsCurrent(requestParameters, initOverrides) {
        const response = await this.getTestTriggerSessionsCurrentRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает число разных клиентов с открытым вопросом на выбранных шагах. Учитываются рабочие процессы.
     * От скольких клиентов ждут ответа на каждом шаге
     */
    async getWaitingClientsRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling getWaitingClients().');
        }
        if (requestParameters['nodeIds'] == null) {
            throw new runtime.RequiredError('nodeIds', 'Required parameter "nodeIds" was null or undefined when calling getWaitingClients().');
        }
        const queryParameters = {};
        if (requestParameters['nodeIds'] != null) {
            queryParameters['node_ids'] = requestParameters['nodeIds'];
        }
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", []], ["oauth2-user", []], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/waiting-clients`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))),
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationWaitingClientsResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает число разных клиентов с открытым вопросом на выбранных шагах. Учитываются рабочие процессы.
     * От скольких клиентов ждут ответа на каждом шаге
     */
    async getWaitingClients(requestParameters, initOverrides) {
        const response = await this.getWaitingClientsRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Сохраняет фильтры и время открытия окна. Подбор и закрытие ошибок начинаются после подтверждения.
     * Подготовить массовое закрытие ошибок
     */
    async incidentResolutionsRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling incidentResolutions().');
        }
        if (requestParameters['prepareAutomationIncidentResolutionDto'] == null) {
            throw new runtime.RequiredError('prepareAutomationIncidentResolutionDto', 'Required parameter "prepareAutomationIncidentResolutionDto" was null or undefined when calling incidentResolutions().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/incident-resolutions`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.PrepareAutomationIncidentResolutionDtoToJSON)(requestParameters['prepareAutomationIncidentResolutionDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationIncidentResolutionDtoFromJSON)(jsonValue));
    }
    /**
     * Сохраняет фильтры и время открытия окна. Подбор и закрытие ошибок начинаются после подтверждения.
     * Подготовить массовое закрытие ошибок
     */
    async incidentResolutions(requestParameters, initOverrides) {
        const response = await this.incidentResolutionsRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Отменяет подготовку до начала обработки ошибок. Уже запущенную обработку остановить этим методом нельзя.
     * Отменить подготовку массового закрытия ошибок автоматизации
     */
    async incidentResolutionsCancelRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling incidentResolutionsCancel().');
        }
        if (requestParameters['operationId'] == null) {
            throw new runtime.RequiredError('operationId', 'Required parameter "operationId" was null or undefined when calling incidentResolutionsCancel().');
        }
        const queryParameters = {};
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/incident-resolutions/{operationId}/cancel`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))).replace(`{${"operationId"}}`, encodeURIComponent(String(requestParameters['operationId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationIncidentResolutionDtoFromJSON)(jsonValue));
    }
    /**
     * Отменяет подготовку до начала обработки ошибок. Уже запущенную обработку остановить этим методом нельзя.
     * Отменить подготовку массового закрытия ошибок автоматизации
     */
    async incidentResolutionsCancel(requestParameters, initOverrides) {
        const response = await this.incidentResolutionsCancelRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Позволяет запустить массовое закрытие ошибок по сохранённым фильтрам. Учитывает только ошибки, которые возникли до открытия операции и всё ещё требуют внимания. Повтор с тем же ID возвращает текущий результат.
     * Подтвердить массовое закрытие ошибок автоматизации
     */
    async incidentResolutionsConfirmRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling incidentResolutionsConfirm().');
        }
        if (requestParameters['operationId'] == null) {
            throw new runtime.RequiredError('operationId', 'Required parameter "operationId" was null or undefined when calling incidentResolutionsConfirm().');
        }
        const queryParameters = {};
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/incident-resolutions/{operationId}/confirm`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))).replace(`{${"operationId"}}`, encodeURIComponent(String(requestParameters['operationId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationIncidentResolutionDtoFromJSON)(jsonValue));
    }
    /**
     * Позволяет запустить массовое закрытие ошибок по сохранённым фильтрам. Учитывает только ошибки, которые возникли до открытия операции и всё ещё требуют внимания. Повтор с тем же ID возвращает текущий результат.
     * Подтвердить массовое закрытие ошибок автоматизации
     */
    async incidentResolutionsConfirm(requestParameters, initOverrides) {
        const response = await this.incidentResolutionsConfirmRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Атомарно уплотняет весь черновик: размещает шаги слева направо по связям, сохраняет направление веток, учитывает высоту блоков, обратные связи и границы групп. Меняет только координаты и размеры групп. Для новой схемы создайте узлы и связи через applyAutomationBatch без ручного подбора координат, затем вызовите этот метод с ревизией из ответа. Для существующей схемы вызывайте при запросе на уплотнение или полную перераскладку; точечные правки не требуют этого метода. Редактор использует тот же алгоритм. MCP получает draft_revision и число перемещённых шагов. Повтор с тем же operation_id и expected_draft_revision не выполняет раскладку повторно.
     * Компактно расположить шаги автоматизации по связям
     */
    async layoutRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling layout().');
        }
        if (requestParameters['layoutAutomationDto'] == null) {
            throw new runtime.RequiredError('layoutAutomationDto', 'Required parameter "layoutAutomationDto" was null or undefined when calling layout().');
        }
        const queryParameters = {};
        if (requestParameters['response'] != null) {
            queryParameters['response'] = requestParameters['response'];
        }
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['xAutomationEditorSessionId'] != null) {
            headerParameters['x-automation-editor-session-id'] = String(requestParameters['xAutomationEditorSessionId']);
        }
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/layout`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.LayoutAutomationDtoToJSON)(requestParameters['layoutAutomationDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.Layout200ResponseFromJSON)(jsonValue));
    }
    /**
     * Атомарно уплотняет весь черновик: размещает шаги слева направо по связям, сохраняет направление веток, учитывает высоту блоков, обратные связи и границы групп. Меняет только координаты и размеры групп. Для новой схемы создайте узлы и связи через applyAutomationBatch без ручного подбора координат, затем вызовите этот метод с ревизией из ответа. Для существующей схемы вызывайте при запросе на уплотнение или полную перераскладку; точечные правки не требуют этого метода. Редактор использует тот же алгоритм. MCP получает draft_revision и число перемещённых шагов. Повтор с тем же operation_id и expected_draft_revision не выполняет раскладку повторно.
     * Компактно расположить шаги автоматизации по связям
     */
    async layout(requestParameters, initOverrides) {
        const response = await this.layoutRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Создаёт один узел автоматизации выбранного типа. Если ID шага уже занят, прочитайте этот шаг через getAutomationNodes. Если нужные настройки уже сохранены, пропустите создание. Для изменения используйте update_node с тем же node_id. Новый ID нужен только для отдельного шага. При повторе ID внутри одного пакета устраните повтор и отправьте исправленный пакет. Перед заполнением config получите нужный элемент через getNodeTypes с catalog_ids. Используйте его default_config и config_schema вместо общей схемы конфигураций всех типов. Для новой схемы сначала создайте все дополнительные источники запуска, затем действия и связи. После этого вызовите layoutAutomation для компактной раскладки без ручного подбора координат. Полную схему удобнее создавать через applyAutomationBatch. Без position используется временная сетка по порядку добавления. Чтобы вставить шаг после кнопки, прочитайте её шаг и переходы через getAutomationNodes с include_edges. Если ID неизвестен, используйте searchAutomationNodes. Сохраните остальные переходы и расположение шагов. Для обзора всей схемы доступен getGraph. Источники запуска не могут иметь входящих связей.
     * Добавить шаг в черновик автоматизации
     */
    async nodesRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling nodes().');
        }
        if (requestParameters['createAutomationNodeDto'] == null) {
            throw new runtime.RequiredError('createAutomationNodeDto', 'Required parameter "createAutomationNodeDto" was null or undefined when calling nodes().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['xAutomationEditorSessionId'] != null) {
            headerParameters['x-automation-editor-session-id'] = String(requestParameters['xAutomationEditorSessionId']);
        }
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/nodes`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.CreateAutomationNodeDtoToJSON)(requestParameters['createAutomationNodeDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationNodeResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Создаёт один узел автоматизации выбранного типа. Если ID шага уже занят, прочитайте этот шаг через getAutomationNodes. Если нужные настройки уже сохранены, пропустите создание. Для изменения используйте update_node с тем же node_id. Новый ID нужен только для отдельного шага. При повторе ID внутри одного пакета устраните повтор и отправьте исправленный пакет. Перед заполнением config получите нужный элемент через getNodeTypes с catalog_ids. Используйте его default_config и config_schema вместо общей схемы конфигураций всех типов. Для новой схемы сначала создайте все дополнительные источники запуска, затем действия и связи. После этого вызовите layoutAutomation для компактной раскладки без ручного подбора координат. Полную схему удобнее создавать через applyAutomationBatch. Без position используется временная сетка по порядку добавления. Чтобы вставить шаг после кнопки, прочитайте её шаг и переходы через getAutomationNodes с include_edges. Если ID неизвестен, используйте searchAutomationNodes. Сохраните остальные переходы и расположение шагов. Для обзора всей схемы доступен getGraph. Источники запуска не могут иметь входящих связей.
     * Добавить шаг в черновик автоматизации
     */
    async nodes(requestParameters, initOverrides) {
        const response = await this.nodesRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Выполняет текущий код в изолированной среде на указанных тестовых данных. Возвращает логи, выход и предполагаемые действия без их применения. Реальные данные проекта не читаются и не изменяются; существование ресурсов не проверяется. Ожидание ограничено, повтор с тем же request_id отклоняется в течение двух минут.
     * Выполнить пробный запуск кода шага
     */
    async nodesCodePreviewRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling nodesCodePreview().');
        }
        if (requestParameters['nodeId'] == null) {
            throw new runtime.RequiredError('nodeId', 'Required parameter "nodeId" was null or undefined when calling nodesCodePreview().');
        }
        if (requestParameters['automationCodePreviewDto'] == null) {
            throw new runtime.RequiredError('automationCodePreviewDto', 'Required parameter "automationCodePreviewDto" was null or undefined when calling nodesCodePreview().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/nodes/{nodeId}/code-preview`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))).replace(`{${"nodeId"}}`, encodeURIComponent(String(requestParameters['nodeId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.AutomationCodePreviewDtoToJSON)(requestParameters['automationCodePreviewDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationCodePreviewResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Выполняет текущий код в изолированной среде на указанных тестовых данных. Возвращает логи, выход и предполагаемые действия без их применения. Реальные данные проекта не читаются и не изменяются; существование ресурсов не проверяется. Ожидание ограничено, повтор с тем же request_id отклоняется в течение двух минут.
     * Выполнить пробный запуск кода шага
     */
    async nodesCodePreview(requestParameters, initOverrides) {
        const response = await this.nodesCodePreviewRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Отправляет один готовый пробный запрос через сервис вебхуков. Оставленные шаблоны переменных отправляются как текст. Не запускает автоматизацию и не записывает переменные. JSON-ответ сохраняется как пример редактора. Ошибка сохранения примера возвращается отдельно от результата запроса. Повторная отправка с тем же request_id отклоняется в течение 10 минут.
     * Выполнить пробный HTTP-запрос шага
     */
    async nodesHttpPreviewRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling nodesHttpPreview().');
        }
        if (requestParameters['nodeId'] == null) {
            throw new runtime.RequiredError('nodeId', 'Required parameter "nodeId" was null or undefined when calling nodesHttpPreview().');
        }
        if (requestParameters['automationHttpPreviewDto'] == null) {
            throw new runtime.RequiredError('automationHttpPreviewDto', 'Required parameter "automationHttpPreviewDto" was null or undefined when calling nodesHttpPreview().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/nodes/{nodeId}/http-preview`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))).replace(`{${"nodeId"}}`, encodeURIComponent(String(requestParameters['nodeId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.AutomationHttpPreviewDtoToJSON)(requestParameters['automationHttpPreviewDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationHttpPreviewResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Отправляет один готовый пробный запрос через сервис вебхуков. Оставленные шаблоны переменных отправляются как текст. Не запускает автоматизацию и не записывает переменные. JSON-ответ сохраняется как пример редактора. Ошибка сохранения примера возвращается отдельно от результата запроса. Повторная отправка с тем же request_id отклоняется в течение 10 минут.
     * Выполнить пробный HTTP-запрос шага
     */
    async nodesHttpPreview(requestParameters, initOverrides) {
        const response = await this.nodesHttpPreviewRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Применяет канонические правила типа узла и проверяет связанные ресурсы. Не изменяет черновик.
     * Проверить настройки шага без сохранения
     */
    async nodesValidateRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling nodesValidate().');
        }
        if (requestParameters['validateAutomationNodeConfigDto'] == null) {
            throw new runtime.RequiredError('validateAutomationNodeConfigDto', 'Required parameter "validateAutomationNodeConfigDto" was null or undefined when calling nodesValidate().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/nodes/validate`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.ValidateAutomationNodeConfigDtoToJSON)(requestParameters['validateAutomationNodeConfigDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationNodeConfigValidationResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Применяет канонические правила типа узла и проверяет связанные ресурсы. Не изменяет черновик.
     * Проверить настройки шага без сохранения
     */
    async nodesValidate(requestParameters, initOverrides) {
        const response = await this.nodesValidateRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Проверяет схему и соответствие шагов между версиями, затем публикует новую версию. Текущие запуски, включая ожидающие и приостановленные, переходят на неё между шагами. Возврат к предыдущему шагу допустим через ответ клиента, кнопку сообщения или управляемый цикл.
     * Опубликовать черновик как новую версию автоматизации
     */
    async publishRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling publish().');
        }
        if (requestParameters['publishAutomationDto'] == null) {
            throw new runtime.RequiredError('publishAutomationDto', 'Required parameter "publishAutomationDto" was null or undefined when calling publish().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/publish`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.PublishAutomationDtoToJSON)(requestParameters['publishAutomationDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationVersionInfoDtoFromJSON)(jsonValue));
    }
    /**
     * Проверяет схему и соответствие шагов между версиями, затем публикует новую версию. Текущие запуски, включая ожидающие и приостановленные, переходят на неё между шагами. Возврат к предыдущему шагу допустим через ответ клиента, кнопку сообщения или управляемый цикл.
     * Опубликовать черновик как новую версию автоматизации
     */
    async publish(requestParameters, initOverrides) {
        const response = await this.publishRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Снимает общую паузу и разрешает новые запуски. Ожидающие шаги сохраняют запланированное время выполнения.
     * Включить автоматизацию после паузы
     */
    async resumeRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling resume().');
        }
        const queryParameters = {};
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/resume`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationStatusResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Снимает общую паузу и разрешает новые запуски. Ожидающие шаги сохраняют запланированное время выполнения.
     * Включить автоматизацию после паузы
     */
    async resume(requestParameters, initOverrides) {
        const response = await this.resumeRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Создаёт production-процесс опубликованной фоновой автоматизации и передаёт заданные начальные значения переменных процесса.
     * Запустить опубликованную фоновую автоматизацию
     */
    async runsRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling runs().');
        }
        if (requestParameters['startAutomationRunDto'] == null) {
            throw new runtime.RequiredError('startAutomationRunDto', 'Required parameter "startAutomationRunDto" was null or undefined when calling runs().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/runs`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.StartAutomationRunDtoToJSON)(requestParameters['startAutomationRunDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.StartAutomationRunResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Создаёт production-процесс опубликованной фоновой автоматизации и передаёт заданные начальные значения переменных процесса.
     * Запустить опубликованную фоновую автоматизацию
     */
    async runs(requestParameters, initOverrides) {
        const response = await this.runsRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Не является паузой: текущий side effect может безопасно закончиться, продолжения не создаются.
     * Необратимо отменить конкретный процесс
     */
    async runsCancelRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling runsCancel().');
        }
        if (requestParameters['runId'] == null) {
            throw new runtime.RequiredError('runId', 'Required parameter "runId" was null or undefined when calling runsCancel().');
        }
        const queryParameters = {};
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/runs/{runId}/cancel`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))).replace(`{${"runId"}}`, encodeURIComponent(String(requestParameters['runId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.CancelAutomationRunResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Не является паузой: текущий side effect может безопасно закончиться, продолжения не создаются.
     * Необратимо отменить конкретный процесс
     */
    async runsCancel(requestParameters, initOverrides) {
        const response = await this.runsCancelRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Закрывает один инцидент для всех участников проекта с записью автора и времени. Сохраняет историю ошибки, не возобновляет процесс и не повторяет шаг.
     * Отметить ошибку решённой
     */
    async runsIncidentsResolveRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling runsIncidentsResolve().');
        }
        if (requestParameters['runId'] == null) {
            throw new runtime.RequiredError('runId', 'Required parameter "runId" was null or undefined when calling runsIncidentsResolve().');
        }
        if (requestParameters['incidentId'] == null) {
            throw new runtime.RequiredError('incidentId', 'Required parameter "incidentId" was null or undefined when calling runsIncidentsResolve().');
        }
        const queryParameters = {};
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/runs/{runId}/incidents/{incidentId}/resolve`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))).replace(`{${"runId"}}`, encodeURIComponent(String(requestParameters['runId']))).replace(`{${"incidentId"}}`, encodeURIComponent(String(requestParameters['incidentId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.VoidApiResponse(response);
    }
    /**
     * Закрывает один инцидент для всех участников проекта с записью автора и времени. Сохраняет историю ошибки, не возобновляет процесс и не повторяет шаг.
     * Отметить ошибку решённой
     */
    async runsIncidentsResolve(requestParameters, initOverrides) {
        await this.runsIncidentsResolveRaw(requestParameters, initOverrides);
    }
    /**
     * Укажите ID запуска. При paused=true текущий шаг может завершиться, а следующие ждут. При paused=false процесс продолжится после снятия всех общих пауз.
     * Приостановить или возобновить один запуск автоматизации
     */
    async runsPauseRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling runsPause().');
        }
        if (requestParameters['runId'] == null) {
            throw new runtime.RequiredError('runId', 'Required parameter "runId" was null or undefined when calling runsPause().');
        }
        if (requestParameters['pauseAutomationRunDto'] == null) {
            throw new runtime.RequiredError('pauseAutomationRunDto', 'Required parameter "pauseAutomationRunDto" was null or undefined when calling runsPause().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/runs/{runId}/pause`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))).replace(`{${"runId"}}`, encodeURIComponent(String(requestParameters['runId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.PauseAutomationRunDtoToJSON)(requestParameters['pauseAutomationRunDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.PauseAutomationRunResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Укажите ID запуска. При paused=true текущий шаг может завершиться, а следующие ждут. При paused=false процесс продолжится после снятия всех общих пауз.
     * Приостановить или возобновить один запуск автоматизации
     */
    async runsPause(requestParameters, initOverrides) {
        const response = await this.runsPauseRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Позволяет перезапустить шаг, исчерпавший автоматические попытки. Создаёт новую задачу для этого шага. Повторный запрос возвращает ту же задачу.
     * Повторить шаг автоматизации после ошибки
     */
    async runsTasksRetryRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling runsTasksRetry().');
        }
        if (requestParameters['runId'] == null) {
            throw new runtime.RequiredError('runId', 'Required parameter "runId" was null or undefined when calling runsTasksRetry().');
        }
        if (requestParameters['taskId'] == null) {
            throw new runtime.RequiredError('taskId', 'Required parameter "taskId" was null or undefined when calling runsTasksRetry().');
        }
        const queryParameters = {};
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/runs/{runId}/tasks/{taskId}/retry`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))).replace(`{${"runId"}}`, encodeURIComponent(String(requestParameters['runId']))).replace(`{${"taskId"}}`, encodeURIComponent(String(requestParameters['taskId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.RetryAutomationTaskResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Позволяет перезапустить шаг, исчерпавший автоматические попытки. Создаёт новую задачу для этого шага. Повторный запрос возвращает ту же задачу.
     * Повторить шаг автоматизации после ошибки
     */
    async runsTasksRetry(requestParameters, initOverrides) {
        const response = await this.runsTasksRetryRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Требует активный тариф проекта. Проверяет текущий черновик, фиксирует неизменяемый тестовый execution plan и формирует durable start intent. Если тарифа нет, запуск отклоняется до создания start intent. Публикация и production-триггеры не изменяются.
     * Создать тестовый процесс текущего черновика
     */
    async testRunsRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling testRuns().');
        }
        if (requestParameters['testAutomationRunDto'] == null) {
            throw new runtime.RequiredError('testAutomationRunDto', 'Required parameter "testAutomationRunDto" was null or undefined when calling testRuns().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/test-runs`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.TestAutomationRunDtoToJSON)(requestParameters['testAutomationRunDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.TestAutomationRunResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Требует активный тариф проекта. Проверяет текущий черновик, фиксирует неизменяемый тестовый execution plan и формирует durable start intent. Если тарифа нет, запуск отклоняется до создания start intent. Публикация и production-триггеры не изменяются.
     * Создать тестовый процесс текущего черновика
     */
    async testRuns(requestParameters, initOverrides) {
        const response = await this.testRunsRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Фиксирует неизменяемую тестовую версию и создаёт отдельный тестовый диалог. Процесс не запускается до совпадения события.
     * Начать ожидание тестового события для триггерного шага черновика
     */
    async testTriggerSessionsRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling testTriggerSessions().');
        }
        if (requestParameters['createAutomationTriggerTestSessionDto'] == null) {
            throw new runtime.RequiredError('createAutomationTriggerTestSessionDto', 'Required parameter "createAutomationTriggerTestSessionDto" was null or undefined when calling testTriggerSessions().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/test-trigger-sessions`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.CreateAutomationTriggerTestSessionDtoToJSON)(requestParameters['createAutomationTriggerTestSessionDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationTriggerTestSessionResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Фиксирует неизменяемую тестовую версию и создаёт отдельный тестовый диалог. Процесс не запускается до совпадения события.
     * Начать ожидание тестового события для триггерного шага черновика
     */
    async testTriggerSessions(requestParameters, initOverrides) {
        const response = await this.testTriggerSessionsRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Проверяет типизированное тестовое событие в изолированной сессии. При совпадении ровно один раз создаёт start intent зафиксированной версии.
     * Сымитировать немесседжевое событие для проверки триггера
     */
    async testTriggerSessionsEventsRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling testTriggerSessionsEvents().');
        }
        if (requestParameters['sessionId'] == null) {
            throw new runtime.RequiredError('sessionId', 'Required parameter "sessionId" was null or undefined when calling testTriggerSessionsEvents().');
        }
        if (requestParameters['simulateAutomationTriggerTestEventDto'] == null) {
            throw new runtime.RequiredError('simulateAutomationTriggerTestEventDto', 'Required parameter "simulateAutomationTriggerTestEventDto" was null or undefined when calling testTriggerSessionsEvents().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/test-trigger-sessions/{sessionId}/events`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))).replace(`{${"sessionId"}}`, encodeURIComponent(String(requestParameters['sessionId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.SimulateAutomationTriggerTestEventDtoToJSON)(requestParameters['simulateAutomationTriggerTestEventDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationTriggerTestSessionResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Проверяет типизированное тестовое событие в изолированной сессии. При совпадении ровно один раз создаёт start intent зафиксированной версии.
     * Сымитировать немесседжевое событие для проверки триггера
     */
    async testTriggerSessionsEvents(requestParameters, initOverrides) {
        const response = await this.testTriggerSessionsEventsRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Позволяет переименовать, настроить или переместить существующий шаг в черновике. Действие шага, например отправка сообщения или запись строки в таблицу, не выполняется. У содержимого и координат разные ревизии. Передайте expected_instance_id из instance_id шага и новый operation_id. Для изменения настроек укажите expected_content_revision и полный config с сохранением остальных полей. Позицию не передавайте. Для шага action.message перенесите значение fileId из ответа импорта в config.message_attachments, например [{\"attachment_id\":\"550e8400-e29b-41d4-a716-446655440021\"}]. В каждом элементе допустимо только поле attachment_id. Для нескольких шагов используйте applyAutomationBatch. Для перемещения укажите position и актуальную expected_position_revision. Для раскладки всей схемы используйте layoutAutomation.
     * Изменить шаг автоматизации
     */
    async updateNodesRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling updateNodes().');
        }
        if (requestParameters['nodeId'] == null) {
            throw new runtime.RequiredError('nodeId', 'Required parameter "nodeId" was null or undefined when calling updateNodes().');
        }
        if (requestParameters['updateAutomationNodeDto'] == null) {
            throw new runtime.RequiredError('updateAutomationNodeDto', 'Required parameter "updateAutomationNodeDto" was null or undefined when calling updateNodes().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['xAutomationEditorSessionId'] != null) {
            headerParameters['x-automation-editor-session-id'] = String(requestParameters['xAutomationEditorSessionId']);
        }
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/nodes/{nodeId}`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))).replace(`{${"nodeId"}}`, encodeURIComponent(String(requestParameters['nodeId']))),
            method: 'PATCH',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.UpdateAutomationNodeDtoToJSON)(requestParameters['updateAutomationNodeDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationNodeResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Позволяет переименовать, настроить или переместить существующий шаг в черновике. Действие шага, например отправка сообщения или запись строки в таблицу, не выполняется. У содержимого и координат разные ревизии. Передайте expected_instance_id из instance_id шага и новый operation_id. Для изменения настроек укажите expected_content_revision и полный config с сохранением остальных полей. Позицию не передавайте. Для шага action.message перенесите значение fileId из ответа импорта в config.message_attachments, например [{\"attachment_id\":\"550e8400-e29b-41d4-a716-446655440021\"}]. В каждом элементе допустимо только поле attachment_id. Для нескольких шагов используйте applyAutomationBatch. Для перемещения укажите position и актуальную expected_position_revision. Для раскладки всей схемы используйте layoutAutomation.
     * Изменить шаг автоматизации
     */
    async updateNodes(requestParameters, initOverrides) {
        const response = await this.updateNodesRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Сохраняет исходный JSON без преобразования чисел. body: null удаляет пример. expected_revision защищает от перезаписи изменений другого редактора; при конфликте возвращает 409.
     * Сохранить или удалить пример JSON-ответа HTTP-шага
     */
    async updateNodesHttpResponseSampleRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling updateNodesHttpResponseSample().');
        }
        if (requestParameters['nodeId'] == null) {
            throw new runtime.RequiredError('nodeId', 'Required parameter "nodeId" was null or undefined when calling updateNodesHttpResponseSample().');
        }
        if (requestParameters['updateAutomationHttpResponseSampleDto'] == null) {
            throw new runtime.RequiredError('updateAutomationHttpResponseSampleDto', 'Required parameter "updateAutomationHttpResponseSampleDto" was null or undefined when calling updateNodesHttpResponseSample().');
        }
        const queryParameters = {};
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/nodes/{nodeId}/http-response-sample`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))).replace(`{${"nodeId"}}`, encodeURIComponent(String(requestParameters['nodeId']))),
            method: 'PATCH',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.UpdateAutomationHttpResponseSampleDtoToJSON)(requestParameters['updateAutomationHttpResponseSampleDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationHttpResponseSampleDtoFromJSON)(jsonValue));
    }
    /**
     * Сохраняет исходный JSON без преобразования чисел. body: null удаляет пример. expected_revision защищает от перезаписи изменений другого редактора; при конфликте возвращает 409.
     * Сохранить или удалить пример JSON-ответа HTTP-шага
     */
    async updateNodesHttpResponseSample(requestParameters, initOverrides) {
        const response = await this.updateNodesHttpResponseSampleRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Проверяет схему автоматизации без запуска и публикации. Показывает ошибки в настройках шагов, ресурсах и ветках, предупреждает о недостижимых шагах и триггерах без продолжения. Перед сообщением об успешном создании исправьте ошибки и предупреждения.
     * Проверить черновик автоматизации перед публикацией
     */
    async validateRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling validate().');
        }
        const queryParameters = {};
        const headerParameters = {};
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/validate`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationValidationResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Проверяет схему автоматизации без запуска и публикации. Показывает ошибки в настройках шагов, ресурсах и ветках, предупреждает о недостижимых шагах и триггерах без продолжения. Перед сообщением об успешном создании исправьте ошибки и предупреждения.
     * Проверить черновик автоматизации перед публикацией
     */
    async validate(requestParameters, initOverrides) {
        const response = await this.validateRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Вычисляет результат по настройкам шага на указанном примере. Переменные и черновик не меняются.
     * Проверить преобразование переменной на пробном значении
     */
    async variableConversionPreviewRaw(requestParameters, initOverrides) {
        if (requestParameters['projectId'] == null) {
            throw new runtime.RequiredError('projectId', 'Required parameter "projectId" was null or undefined when calling variableConversionPreview().');
        }
        if (requestParameters['automationVariableConversionPreviewDto'] == null) {
            throw new runtime.RequiredError('automationVariableConversionPreviewDto', 'Required parameter "automationVariableConversionPreviewDto" was null or undefined when calling variableConversionPreview().');
        }
        const queryParameters = {};
        if (requestParameters['projectId'] != null) {
            queryParameters['project_id'] = requestParameters['projectId'];
        }
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/variable-conversion-preview`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.AutomationVariableConversionPreviewDtoToJSON)(requestParameters['automationVariableConversionPreviewDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationVariableConversionPreviewResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Вычисляет результат по настройкам шага на указанном примере. Переменные и черновик не меняются.
     * Проверить преобразование переменной на пробном значении
     */
    async variableConversionPreview(requestParameters, initOverrides) {
        const response = await this.variableConversionPreviewRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Возвращает результат проверки формата на указанном примере.
     * Проверить формат пробного текста
     */
    async variableFormatPreviewRaw(requestParameters, initOverrides) {
        if (requestParameters['projectId'] == null) {
            throw new runtime.RequiredError('projectId', 'Required parameter "projectId" was null or undefined when calling variableFormatPreview().');
        }
        if (requestParameters['automationVariableFormatPreviewDto'] == null) {
            throw new runtime.RequiredError('automationVariableFormatPreviewDto', 'Required parameter "automationVariableFormatPreviewDto" was null or undefined when calling variableFormatPreview().');
        }
        const queryParameters = {};
        if (requestParameters['projectId'] != null) {
            queryParameters['project_id'] = requestParameters['projectId'];
        }
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/variable-format-preview`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.AutomationVariableFormatPreviewDtoToJSON)(requestParameters['automationVariableFormatPreviewDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.AutomationVariableFormatPreviewResponseDtoFromJSON)(jsonValue));
    }
    /**
     * Возвращает результат проверки формата на указанном примере.
     * Проверить формат пробного текста
     */
    async variableFormatPreview(requestParameters, initOverrides) {
        const response = await this.variableFormatPreviewRaw(requestParameters, initOverrides);
        return await response.value();
    }
    /**
     * Заменяет текущий черновик снимком выбранной версии. MCP получает ID восстановленной версии и ревизию черновика. Активная опубликованная версия не меняется до следующей публикации.
     * Восстановить опубликованную версию в черновик
     */
    async versionsRestoreRaw(requestParameters, initOverrides) {
        if (requestParameters['automationId'] == null) {
            throw new runtime.RequiredError('automationId', 'Required parameter "automationId" was null or undefined when calling versionsRestore().');
        }
        if (requestParameters['versionId'] == null) {
            throw new runtime.RequiredError('versionId', 'Required parameter "versionId" was null or undefined when calling versionsRestore().');
        }
        if (requestParameters['restoreAutomationVersionDto'] == null) {
            throw new runtime.RequiredError('restoreAutomationVersionDto', 'Required parameter "restoreAutomationVersionDto" was null or undefined when calling versionsRestore().');
        }
        const queryParameters = {};
        if (requestParameters['response'] != null) {
            queryParameters['response'] = requestParameters['response'];
        }
        const headerParameters = {};
        headerParameters['Content-Type'] = 'application/json';
        if (requestParameters['xAutomationEditorSessionId'] != null) {
            headerParameters['x-automation-editor-session-id'] = String(requestParameters['xAutomationEditorSessionId']);
        }
        if (requestParameters['acceptLanguage'] != null) {
            headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
        }
        await (0, authorization_1.authorize)(this.configuration, headerParameters, [["oauth2", ["can_manage_automations"]], ["oauth2-user", ["can_manage_automations"]], ["api-key", []]]);
        const response = await this.request({
            path: `/api/automations/{automationId}/versions/{versionId}/restore`.replace(`{${"automationId"}}`, encodeURIComponent(String(requestParameters['automationId']))).replace(`{${"versionId"}}`, encodeURIComponent(String(requestParameters['versionId']))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: (0, index_1.RestoreAutomationVersionDtoToJSON)(requestParameters['restoreAutomationVersionDto']),
        }, initOverrides);
        return new runtime.JSONApiResponse(response, (jsonValue) => (0, index_1.VersionsRestore200ResponseFromJSON)(jsonValue));
    }
    /**
     * Заменяет текущий черновик снимком выбранной версии. MCP получает ID восстановленной версии и ревизию черновика. Активная опубликованная версия не меняется до следующей публикации.
     * Восстановить опубликованную версию в черновик
     */
    async versionsRestore(requestParameters, initOverrides) {
        const response = await this.versionsRestoreRaw(requestParameters, initOverrides);
        return await response.value();
    }
}
exports.AutomationsApi = AutomationsApi;
/**
 * @export
 */
exports.AttachmentsConfirmAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.AttachmentsFromUrlAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.AttachmentsUploadUrlAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.AutomationsAvatarConfirmAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.AutomationsAvatarFromUrlAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.AutomationsAvatarUploadUrlAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.AutomationsCreateAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.AutomationsDeactivateAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.AutomationsGetByIdAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.AutomationsGetTestDialogAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.AutomationsGetVersionsAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.AutomationsListTypeEnum = {
    Contextual: 'contextual',
    Background: 'background'
};
/**
 * @export
 */
exports.AutomationsListChannelTypeEnum = {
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
exports.AutomationsListAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.AutomationsPauseAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.AutomationsTestDialogMessagesAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.AutomationsUpdateAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.BatchResponseEnum = {
    Changes: 'changes',
    Receipt: 'receipt'
};
/**
 * @export
 */
exports.BatchAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ChannelsDeliveryRecoveryRetryAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.DeleteDialogsAssignmentsAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.DeleteEdgesAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.DeleteNodesAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.DeleteTestTriggerSessionsAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.DialogsAssignmentsAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.EdgesAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.FormulaPreviewAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetAttachmentsAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetAttentionAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetCallEntriesCallersAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetChannelsDeliveryRecoveryAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetDialogsAssignmentsAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetDialogsRunsStatusEnum = {
    Active: 'active',
    Parked: 'parked',
    Completed: 'completed',
    Failed: 'failed',
    Cancelled: 'cancelled'
};
/**
 * @export
 */
exports.GetDialogsRunsStateEnum = {
    Active: 'active',
    Parked: 'parked',
    Completed: 'completed',
    Failed: 'failed',
    Cancelled: 'cancelled'
};
/**
 * @export
 */
exports.GetDialogsRunsAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetFormulaCatalogAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetFunnelOptionsAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetGraphViewEnum = {
    Draft: 'draft',
    Published: 'published'
};
/**
 * @export
 */
exports.GetGraphAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetIncidentResolutionsAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetNodeTypesResponseEnum = {
    Compact: 'compact'
};
/**
 * @export
 */
exports.GetNodeTypesAutomationTypeEnum = {
    Contextual: 'contextual',
    Background: 'background'
};
/**
 * @export
 */
exports.GetNodeTypesAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetNodesViewEnum = {
    Draft: 'draft',
    Published: 'published'
};
/**
 * @export
 */
exports.GetNodesAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetNodesHttpResponseSampleAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetNodesSearchViewEnum = {
    Draft: 'draft',
    Published: 'published'
};
/**
 * @export
 */
exports.GetNodesSearchTypesEnum = {
    TriggerBirthday: 'trigger.birthday',
    TriggerStart: 'trigger.start',
    TriggerStartButton: 'trigger.start_button',
    TriggerMembershipJoined: 'trigger.membership_joined',
    TriggerIncomingMessage: 'trigger.incoming_message',
    TriggerSegmentEntered: 'trigger.segment_entered',
    TriggerEvent: 'trigger.event',
    TriggerMessageEvent: 'trigger.message_event',
    TriggerDialogEvent: 'trigger.dialog_event',
    TriggerContactEvent: 'trigger.contact_event',
    TriggerAppEvent: 'trigger.app_event',
    TriggerLandingForm: 'trigger.landing_form',
    TriggerDeal: 'trigger.deal',
    ConditionDeal: 'condition.deal',
    ActionDeal: 'action.deal',
    TriggerBooking: 'trigger.booking',
    TriggerPaymentReceived: 'trigger.payment_received',
    TriggerTelegramPostStars: 'trigger.telegram_post_stars',
    ConditionGroup: 'condition.group',
    ConditionVariable: 'condition.variable',
    ConditionAi: 'condition.ai',
    ConditionDateTime: 'condition.date_time',
    ConditionSegment: 'condition.segment',
    ConditionFunnelStage: 'condition.funnel_stage',
    ConditionHistory: 'condition.history',
    ConditionAutomation: 'condition.automation',
    ConditionAgent: 'condition.agent',
    ConditionOperatorAssignment: 'condition.operator_assignment',
    ConditionChannelType: 'condition.channel_type',
    ConditionContactChannelState: 'condition.contact_channel_state',
    ConditionTableRow: 'condition.table_row',
    BranchRandom: 'branch.random',
    ActionSetVariable: 'action.set_variable',
    ActionMessage: 'action.message',
    ActionDeleteMessage: 'action.delete_message',
    ActionPoll: 'action.poll',
    ActionVkGallery: 'action.vk_gallery',
    ActionTelegramWidget: 'action.telegram_widget',
    ActionTelegramInvoice: 'action.telegram_invoice',
    ActionTyping: 'action.typing',
    ActionRequestPhone: 'action.request_phone',
    ActionRequestLocation: 'action.request_location',
    ActionExternalKeyboard: 'action.external_keyboard',
    ActionActivity: 'action.activity',
    ActionTelegramCallbackNotice: 'action.telegram_callback_notice',
    ActionAgentRequest: 'action.agent_request',
    ActionAddSegment: 'action.add_segment',
    ActionMoveFunnelStage: 'action.move_funnel_stage',
    ActionRemoveSegment: 'action.remove_segment',
    ActionAddAutomation: 'action.add_automation',
    ActionRemoveAutomation: 'action.remove_automation',
    ActionAssignAgent: 'action.assign_agent',
    ActionUnassignAgent: 'action.unassign_agent',
    ActionHandoffToOperator: 'action.handoff_to_operator',
    ActionTableWrite: 'action.table_write',
    ActionHttp: 'action.http',
    ActionCode: 'action.code',
    ActionApp: 'action.app',
    ActionBooking: 'action.booking',
    ControlWait: 'control.wait',
    ControlStopRun: 'control.stop_run',
    ControlLoop: 'control.loop',
    ControlReturn: 'control.return'
};
/**
 * @export
 */
exports.GetNodesSearchAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetOperationsAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetOperatorOptionsAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetOptionsTypeEnum = {
    Contextual: 'contextual',
    Background: 'background'
};
/**
 * @export
 */
exports.GetOptionsChannelTypeEnum = {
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
exports.GetOptionsAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetRunReferencesAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetRunsStatusEnum = {
    Active: 'active',
    Parked: 'parked',
    Completed: 'completed',
    Failed: 'failed',
    Cancelled: 'cancelled'
};
/**
 * @export
 */
exports.GetRunsStateEnum = {
    Active: 'active',
    Parked: 'parked',
    Completed: 'completed',
    Failed: 'failed',
    Cancelled: 'cancelled'
};
/**
 * @export
 */
exports.GetRunsAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetRuns2AcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetTestTriggerSessionsAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetTestTriggerSessionsCurrentAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.GetWaitingClientsAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.IncidentResolutionsAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.IncidentResolutionsCancelAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.IncidentResolutionsConfirmAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.LayoutResponseEnum = {
    Changes: 'changes',
    Receipt: 'receipt'
};
/**
 * @export
 */
exports.LayoutAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.NodesAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.NodesCodePreviewAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.NodesHttpPreviewAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.NodesValidateAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.PublishAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ResumeAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.RunsAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.RunsCancelAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.RunsIncidentsResolveAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.RunsPauseAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.RunsTasksRetryAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.TestRunsAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.TestTriggerSessionsAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.TestTriggerSessionsEventsAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.UpdateNodesAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.UpdateNodesHttpResponseSampleAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.ValidateAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.VariableConversionPreviewAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.VariableFormatPreviewAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
/**
 * @export
 */
exports.VersionsRestoreResponseEnum = {
    Receipt: 'receipt'
};
/**
 * @export
 */
exports.VersionsRestoreAcceptLanguageEnum = {
    Ru: 'ru',
    En: 'en'
};
