const assert = require('node:assert/strict');
const test = require('node:test');
const { AiSenlerClient } = require('../dist');
const {
  PrepareContactOperationDtoActionFromJSON,
  PrepareContactOperationDtoActionToJSON,
} = require('../dist/generated/models/PrepareContactOperationDtoAction');

const uuid = '00000000-0000-4000-8000-000000000001';
const id = '507f1f77bcf86cd799439011';
const examples = [
  [{ type: 'sync-profile' }, { type: 'sync-profile' }],
  [
    { type: 'add-to-segment', segmentId: id, startSegmentAutomations: false },
    { type: 'add-to-segment', segment_id: id, start_segment_automations: false },
  ],
  [
    { type: 'remove-from-segment', segmentId: id },
    { type: 'remove-from-segment', segment_id: id },
  ],
  [
    { type: 'assign-dialog-agent', agentId: uuid },
    { type: 'assign-dialog-agent', agent_id: uuid },
  ],
  [
    { type: 'start-automation', automationId: id, oneChannelPerRecipient: false },
    { type: 'start-automation', automation_id: id, one_channel_per_recipient: false },
  ],
  [{ refresh: true }, { refresh: true }],
  [
    { segment: { segmentId: id, action: 'remove' } },
    { segment: { segment_id: id, action: 'remove' } },
  ],
  [
    { agent: { agentId: uuid, invokeAgent: false } },
    { agent: { agent_id: uuid, invoke_agent: false } },
  ],
  [{ automation: { automationId: id } }, { automation: { automation_id: id } }],
];

test('bulk prepare sends every named and original contact action in its wire format', async () => {
  const requests = [];
  const client = new AiSenlerClient({
    accessToken: 'test',
    baseUrl: 'http://localhost',
    fetchApi: async (url, init) => {
      requests.push({
        path: new URL(url).pathname,
        method: init.method,
        body: JSON.parse(init.body),
      });
      return new Response('null', { status: 200 });
    },
  });
  for (const [action, expected] of examples) {
    await client.contacts.contactsBulkPrepare({
      prepareContactOperationDto: {
        projectId: uuid,
        requestId: uuid,
        action,
        audience: { allRecipients: true },
      },
    });
    assert.deepEqual(requests.at(-1), {
      path: '/api/contacts/bulk/prepare',
      method: 'POST',
      body: {
        project_id: uuid,
        request_id: uuid,
        action: expected,
        audience: { all_recipients: true },
      },
    });
    const parsed = PrepareContactOperationDtoActionFromJSON(expected);
    assert.deepEqual(JSON.parse(JSON.stringify(parsed)), action);
  }
  assert.equal(requests.length, examples.length);
});

test('single reward actions preserve their request ID and return proof of the original result', async () => {
  const agentId = '00000000-0000-4000-8000-000000000002';
  const client = new AiSenlerClient({
    accessToken: 'test',
    baseUrl: 'http://localhost',
    fetchApi: async (url, init) => {
      const action = new URL(url).pathname;
      const body = JSON.parse(init.body);
      assert.equal(init.method, 'POST');
      if (action === '/api/contacts/' + id + '/actions/add-to-segment') {
        assert.deepEqual(body, { segment_id: id, apply_segment_actions: false, request_id: uuid });
        return Response.json({
          id,
          analytics_identifiers: [],
          funnels: [],
          spaces: [],
          segments: [],
          pending_segments: [],
          action_result: { request_id: uuid, segment_id: id, outcome: 'already_applied' },
        });
      }
      assert.equal(action, '/api/contacts/' + id + '/actions/assign-dialog-agent');
      assert.deepEqual(body, { agent_id: agentId, request_id: uuid });
      return Response.json({
        request_id: uuid,
        contact_id: id,
        agent_id: agentId,
        dialog_id: id,
        outcome: 'applied',
      });
    },
  });
  const segment = await client.contacts.actionsAddToSegment({
    contactId: id,
    addContactToSegmentDto: { segmentId: id, applySegmentActions: false, requestId: uuid },
  });
  assert.deepEqual(segment.actionResult, {
    requestId: uuid,
    segmentId: id,
    outcome: 'already_applied',
  });
  assert.deepEqual(segment.segments, []);
  const assignment = await client.contacts.actionsAssignDialogAgent({
    contactId: id,
    assignContactDialogAgentDto: { agentId, requestId: uuid },
  });
  assert.equal(assignment.requestId, uuid);
  assert.equal(assignment.dialogId, id);
  assert.equal(assignment.outcome, 'applied');
});

test('an unknown contact action cannot turn into an empty operation', () => {
  assert.throws(() => PrepareContactOperationDtoActionToJSON({ type: 'unknown' }), TypeError);
  assert.throws(() => PrepareContactOperationDtoActionFromJSON({ type: 'unknown' }), TypeError);
});
