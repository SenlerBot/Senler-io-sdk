const assert = require('node:assert/strict');
const test = require('node:test');
const { AiSenlerClient } = require('../dist');

test('automation batch reads both the default graph and the explicitly requested changes', async () => {
  const operationId = '00000000-0000-4000-8000-000000000001';
  const id = '507f1f77bcf86cd799439011';
  const date = '2026-12-01T00:00:00Z';
  const operation = { operation_id: operationId, sequence: 2, type: 'batch_applied',
    node_id: null, edge_id: null, payload: { operations: [] }, created_at: date };
  const draft = { id, revision: 2, operation_sequence: 2, validation_errors: [] };
  const full = { automation: { id, name: 'Example', created_at: date, updated_at: date },
    nodes: [], edges: [], groups: [], draft, applied_operation: operation, has_unpublished_changes: false };
  const changes = { operation, draft, has_unpublished_changes: false };
  const formats = [];
  const client = new AiSenlerClient({ accessToken: 'test', baseUrl: 'http://localhost',
    fetchApi: async (url, init) => {
      assert.equal(init.method, 'POST');
      assert.equal(JSON.parse(init.body).operation_id, operationId);
      const format = new URL(url).searchParams.get('response');
      formats.push(format);
      return Response.json(format === 'changes' ? changes : full);
    } });
  const request = { automationId: id, applyAutomationBatchDto: { operationId, expectedDraftRevision: 1,
    operations: [{ kind: 'update_node', nodeId: operationId, name: 'Example' }] } };
  const graph = await client.automations.batch(request);
  assert.equal(graph.automation.id, id);
  assert.deepEqual(graph.nodes, []);
  assert.equal(graph.appliedOperation.operationId, operationId);
  assert.equal(graph.hasUnpublishedChanges, false);
  const receipt = await client.automations.batch({ ...request, response: 'changes' });
  assert.equal(receipt.operation.operationId, operationId);
  assert.equal(receipt.draft.operationSequence, 2);
  assert.equal(receipt.hasUnpublishedChanges, false);
  assert.equal(Object.hasOwn(receipt, 'nodes'), false);
  assert.deepEqual(formats, [null, 'changes']);
});

test('client preserves compact receipts and both forms of the step catalog', async () => {
  const operationId = '00000000-0000-4000-8000-000000000001';
  const id = '507f1f77bcf86cd799439011';
  const base = { operation_id: operationId, draft_revision: 23 };
  const client = new AiSenlerClient({ accessToken: 'test', baseUrl: 'http://localhost',
    fetchApi: async (target) => {
      const url = new URL(target);
      if (url.pathname.endsWith('/node-types')) {
        assert.equal(url.searchParams.get('response'), 'compact');
        return Response.json(url.searchParams.has('catalog_ids') ? { items: [] }
          : { types: [{ catalog_id: 'control.wait', title: 'Wait', description: 'Wait for a time' }], next_cursor: 'control.wait' });
      }
      assert.equal(url.searchParams.get('response'), 'receipt');
      return Response.json({ ...base, ...(url.pathname.endsWith('/batch') ? { generated_ids: [{ operation_index: 0, id: operationId }] }
        : url.pathname.endsWith('/layout') ? { moved_nodes: 600 } : { restored_version_id: id }) });
    } });
  const body = { operationId, expectedDraftRevision: 22 };
  const params = { automationId: id, response: 'receipt' };
  const batch = await client.automations.batch({ ...params, applyAutomationBatchDto: { ...body, operations: [] } });
  assert.equal(batch.draftRevision, 23);
  assert.deepEqual(batch.generatedIds, [{ operationIndex: 0, id: operationId }]);
  assert.equal((await client.automations.layout({ ...params, layoutAutomationDto: body })).movedNodes, 600);
  assert.equal((await client.automations.versionsRestore({ ...params, versionId: id, restoreAutomationVersionDto: body })).restoredVersionId, id);
  const discovery = { projectId: operationId, response: 'compact' };
  const page = await client.automations.getNodeTypes(discovery);
  assert.equal(page.nextCursor, 'control.wait');
  assert.equal(page.types[0].catalogId, 'control.wait');
  assert.deepEqual((await client.automations.getNodeTypes({ ...discovery, catalogIds: ['missing'] })).items, []);
});
