const assert = require('node:assert/strict');
const test = require('node:test');
const { AiSenlerClient } = require('../dist');

for (const chooseChannel of [true, false]) {
  test(`SDK preserves the person and both channel IDs (explicit channel=${chooseChannel})`, async () => {
    const project = '00000000-0000-4000-8000-000000000001';
    const contact = 'a'.repeat(24);
    const channels = [0, 1].map((i) => ({
      channel_id: '00000000-0000-4000-8000-00000000000' + (i + 2),
      channel_type: 'vk',
      display_name: 'Anna',
      is_subscribed: i === 1,
      can_message: i === 1,
    }));
    const client = new AiSenlerClient({
      accessToken: 'test',
      baseUrl: 'http://localhost',
      fetchApi: async (url, init) => {
        const request = new URL(url);
        if (init.method === 'GET') {
          assert.equal(request.pathname, '/api/contacts');
          assert.equal(request.searchParams.get('project_id'), project);
          assert.equal(request.searchParams.has('link_id'), false);
          assert.equal(request.searchParams.get('contact_id'), contact);
          if (request.searchParams.has('channel_id')) {
            assert.equal(request.searchParams.get('channel_id'), channels[0].channel_id);
            return Response.json({
              enabled: true,
              next_cursor: null,
              items: [{ contact_id: contact, segment_ids: [], channels: channels.slice(0, 1) }],
            });
          }
          assert.equal(request.searchParams.get('view'), 'full');
          return Response.json({
            enabled: true,
            next_cursor: null,
            items: [
              {
                contact_id: contact,
                segment_ids: [],
                person: {
                  birthday: null,
                  birthday_mode: 'channel',
                  birthday_channel: null,
                  funnels: [],
                  is_project_operator: false,
                  operator_notes: 'Returns in April',
                  is_blacklisted: false,
                },
                channels,
                conflicting_fields: ['first_name'],
                profile: {
                  first_name: null,
                  last_name: 'Example',
                  email: null,
                  phone: null,
                  city: null,
                  country: null,
                },
              },
            ],
          });
        }
        assert.equal(init.method, 'POST');
        assert.equal(request.pathname, '/api/contacts/messages');
        assert.deepEqual(JSON.parse(init.body), {
          contact_id: contact,
          ...(chooseChannel ? { channel_id: channels[1].channel_id } : {}),
          content: 'Synthetic test',
          idempotency_key: 'unique',
        });
        return Response.json({ dialog_id: 'dialog', event_id: 'event' });
      },
    });
    const resolved = await client.contacts.getContacts({
      projectId: project,
      contactId: contact,
      channelId: channels[0].channel_id,
    });
    assert.equal(resolved.items[0].channels.length, 1);
    assert.equal(resolved.items[0].person, undefined);
    const page = await client.contacts.getContacts({
      projectId: project,
      contactId: resolved.items[0].contactId,
      view: 'full',
    });
    assert.equal(page.nextCursor, null);
    const [record] = page.items;
    assert.equal(record.person.operatorNotes, 'Returns in April');
    assert.equal(record.person.isBlacklisted, false);
    assert.deepEqual(record.conflictingFields, ['first_name']);
    assert.equal(record.profile.lastName, 'Example');
    assert.deepEqual(
      record.channels.map((channel) => channel.channelId),
      channels.map((channel) => channel.channel_id),
    );
    assert.equal(record.contactId, contact);
    assert.ok(record.channels.every((channel) => !('linkId' in channel)));
    const channel = record.channels.find((item) => item.canMessage);
    const message = await client.contacts.messages({
      sendContactMessageDto: {
        contactId: record.contactId,
        ...(chooseChannel ? { channelId: channel.channelId } : {}),
        content: 'Synthetic test',
        idempotencyKey: 'unique',
      },
    });
    assert.deepEqual(message, { dialogId: 'dialog', eventId: 'event' });
  });
}

test('SDK import uses the contact file endpoint and preserves the payload', async () => {
  const calls = [];
  const client = new AiSenlerClient({
    accessToken: 'test',
    baseUrl: 'http://localhost',
    fetchApi: async (url, init) => {
      calls.push({ path: new URL(url).pathname, method: init.method, body: JSON.parse(init.body) });
      return Response.json({ error: 'invalid test file' }, { status: 400 });
    },
  });
  const params = { createContactFileDto: { channelId: 'channel', filename: 'test.csv', size: 32 } };
  const failed = (err) => err.response?.status === 400;
  await assert.rejects(client.contacts.contactsImportFileUpload(params), failed);
  assert.deepEqual(
    calls,
    [{
      path: '/api/contacts/import/file/upload',
      method: 'POST',
      body: { channel_id: 'channel', filename: 'test.csv', size: 32 },
    }],
  );
});

test('SDK keeps the two import methods on their own resources', async () => {
  const calls = [];
  const client = new AiSenlerClient({
    accessToken: 'test',
    baseUrl: 'http://localhost',
    fetchApi: async (url, init) => {
      calls.push([init.method, new URL(url).pathname, JSON.parse(init.body)]);
      return Response.json({ error: 'invalid test import' }, { status: 400 });
    },
  });
  const channelId = '00000000-0000-4000-8000-000000000001';
  const projectId = '00000000-0000-4000-8000-000000000002';
  const failed = (err) => err.response?.status === 400;
  await assert.rejects(
    client.contacts.contactsImport({ createImportProcessDto: { channelId, externalUserIds: ['42'] } }),
    failed,
  );
  await assert.rejects(
    client.mcpServers._import({ importServersUserDto: { projectId, servers: [] } }),
    failed,
  );
  assert.deepEqual(calls, [
    ['POST', '/api/contacts/import', { channel_id: channelId, external_user_ids: ['42'] }],
    ['POST', '/api/mcp-servers/import', { project_id: projectId, servers: [] }],
  ]);
});
