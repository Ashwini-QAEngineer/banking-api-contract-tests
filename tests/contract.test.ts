import { PactV3 } from '@pact-foundation/pact';
import { like } from '@pact-foundation/pact/src/dsl/matchers';
import axios from 'axios';
import * as path from 'path';

const provider = new PactV3({
  consumer: 'BankingConsumer',
  provider: 'BankingProvider',
  dir: path.resolve(process.cwd(), 'pacts'),
});

describe('Banking API Contract Tests', () => {
  test('GET /accounts/1 returns account data', () => {
    return provider
      .given('account 1 exists')
      .uponReceiving('a request for account 1')
      .withRequest({ method: 'GET', path: '/accounts/1' })
      .willRespondWith({
        status: 200,
        body: { id: like(1), type: like('CHECKING'), balance: like(1500.00) }
      })
      .executeTest(async (mockserver) => {
        const res = await axios.get(`${mockserver.url}/accounts/1`);
        expect(res.status).toBe(200);
        expect(res.data).toHaveProperty('id');
        expect(res.data).toHaveProperty('balance');
      });
  });
});
