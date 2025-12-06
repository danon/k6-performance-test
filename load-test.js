import http from 'k6/http';
import {check, sleep} from 'k6';

export const options = {
  vus: 50, // virtual users
  duration: '2m',
  thresholds: {
    http_req_duration: ['p(95)<500'], // 95% of requests < 500ms
    http_req_failed: ['rate<0.01'],   // < 1% errors
  },
};

export default function () {
  const res = http.get('http://localhost:9615/');
  check(res, {
    'status is 2xx/3xx': (r) => r.status >= 200 && r.status < 400,
  });
  sleep(0.1); // slight pause so requests are not 0-think-time unrealistic
}
