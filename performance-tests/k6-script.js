import http from 'k6/http';
import { check, sleep } from 'k6';
import { Trend } from 'k6/metrics';

export const options = {
  vus: 50,
  duration: '30s',
  thresholds: {
    'http_req_duration': ['p(95) < 2000'],
    'errors': ['rate<0.01']
  }
};

const tResp = new Trend('response_time');

export default function () {
  const res = http.get('https://multyfi.com/api/multibaggers/historical', {
    headers: { 'Accept': 'application/json' }
  });

  tResp.add(res.timings.duration);

  check(res, {
    'status is 200': (r) => r.status === 200,
    'has data array': (r) => {
      try {
        const body = r.json();
        return body && Array.isArray(body.data) && body.data.length > 0;
      } catch (e) { return false; }
    }
  });

  sleep(1);
}
