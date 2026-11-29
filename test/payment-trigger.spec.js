const assert = require('node:assert/strict');
const test = require('node:test');
const { AiSenlerClient } = require('../dist');

const channelId = 'cb644821-fd6c-482a-a8f8-ac33a2246169';
const orderSamples = [
  ['a nested object', { id: 'order-42', items: [{ sku: 'ticket', quantity: 2 }] }],
  ['a string ID', 'order-42'],
  ['a numeric ID', 42],
  ['an array', ['order-42', 2]],
  ['a boolean', false],
  ['null', null],
];

for (const [description, order] of orderSamples) {
  test(`the payment trigger simulator receives ${description} as order data`, async () => {
    let body;
    const client = new AiSenlerClient({
      accessToken: 'test-token',
      baseUrl: 'https://api.senler.example',
      fetchApi: async (_url, request) => {
        body = JSON.parse(request.body);
        return new Response('{}', { status: 201 });
      },
    });
    const payment = { platform: 'tg', currency: 'XTR', amount: 100, kind: 'once' };

    await client.automations.testTriggerSessionsEventsRaw({
      automationId: '507f1f77bcf86cd799439011',
      sessionId: '507f1f77bcf86cd799439012',
      simulateAutomationTriggerTestEventDto: {
        eventType: 'payment_received',
        payload: { payment: { ...payment, channelId, paymentId: 'charge-1', orderData: order } },
      },
    });

    assert.deepEqual(body, {
      event_type: 'payment_received',
      payload: { payment: { ...payment, channel_id: channelId, payment_id: 'charge-1', order_data: order } },
    });
  });
}
