const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const { AiSenlerClient, DealsApi, ResponseError } = require('../dist');
const { Configuration } = require('../dist/generated/runtime');

const projectId = 'probe';
const baseUrl = 'https://sdk.invalid';
const header = (init) => new Headers(init.headers).get('authorization');

test('getDeals uses a single credential and preserves named OAuth scopes', async () => {
  for (const [accessToken, expected] of [
    ['token', 'Bearer token'],
    ['Bearer token', 'Bearer token'],
    [(name) => (name === 'api-key' ? 'key' : ''), 'Bearer key'],
    [(name) => (name === 'oauth2-user' ? 'user' : ''), 'Bearer user'],
    [(name) => name, 'Bearer oauth2'],
    [() => '', null],
  ]) {
    const requests = [];
    const api = new DealsApi(
      new Configuration({
        basePath: baseUrl,
        accessToken,
        fetchApi: async (_url, init) => {
          requests.push(header(init));
          return Response.json({ items: [] });
        },
      }),
    );
    await api.getDeals({ projectId });
    assert.deepEqual(requests, [expected]);
  }
  const credentials = [];
  const api = new DealsApi(
    new Configuration({
      basePath: baseUrl,
      accessToken: (name, scopes) => {
        credentials.push({ name, scopes });
        return 'token';
      },
      fetchApi: async () => Response.json({ items: [] }),
    }),
  );
  await api.dealFunnelsRaw({
    projectId,
    saveDealFunnelDto: {
      commandId: 'offline',
      name: 'Orders',
      currency: 'RUB',
      stages: [],
      fields: [],
      cardFields: [],
      lossReasons: [],
    },
  });
  assert.equal(credentials.length, 1);
  assert.equal(credentials[0].name, 'oauth2');
  assert.deepEqual(credentials[0].scopes, ['can_manage_deal_funnels']);
});

test('a late 401 reuses a renewed token, without a second refresh', async () => {
  let release;
  const late = new Promise((resolve) => {
    release = resolve;
  });
  let started;
  const ready = new Promise((resolve) => {
    started = resolve;
  });
  let refreshes = 0;
  let retried = 0;
  const client = new AiSenlerClient({
    baseUrl,
    accessToken: 'stale',
    refreshToken: 'r0',
    clientId: 'id',
    clientSecret: 'test',
    fetchApi: async (url, init) => {
      if (url.endsWith('/oauth/token')) {
        refreshes++;
        return Response.json({ access_token: 'fresh', refresh_token: 'r1' });
      }
      if (header(init) === 'Bearer stale') {
        if (url.endsWith('=late')) {
          started();
          await late;
        }
        return Response.json({}, { status: 401 });
      }
      assert.equal(header(init), 'Bearer fresh');
      retried++;
      return Response.json({ items: [] });
    },
  });
  const second = client.deals.getDeals({ projectId: 'late' });
  await ready;
  await client.deals.getDeals({ projectId });
  release();
  await second;
  assert.equal(refreshes, 1);
  assert.equal(retried, 2);
});

test('retry a rejected token at most once, only when refresh is enabled', async () => {
  for (const enabled of [false, true]) {
    const requests = [];
    const client = new AiSenlerClient({
      baseUrl,
      accessToken: 'Bearer old',
      ...(enabled && { refreshToken: 'r0', clientId: 'id', clientSecret: 'test' }),
      fetchApi: async (url, init) => {
        if (url.endsWith('/oauth/token'))
          return Response.json({ access_token: 'new', refresh_token: 'r1' });
        requests.push(header(init));
        return Response.json({}, { status: 401 });
      },
    });
    await assert.rejects(client.deals.getDeals({ projectId }), ResponseError);
    assert.deepEqual(requests, enabled ? ['Bearer old', 'Bearer new'] : ['Bearer old']);
  }
});

test('the README agent example calls a real SDK method', async () => {
  const readme = fs.readFileSync(require.resolve('../README.md'), 'utf8');
  const [, method] = readme.match(/await client\.agents\.(\w+)\(/);
  let request;
  const client = new AiSenlerClient({
    baseUrl,
    accessToken: 'test',
    fetchApi: async (url) => {
      request = new URL(url);
      return Response.json({ items: [] });
    },
  });
  await client.agents[method]({ projectId, limit: 20 });
  assert.equal(request.pathname, '/api/agents');
  assert.equal(request.searchParams.get('project_id'), projectId);
});
