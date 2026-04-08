import http from 'k6/http';
import { sleep } from 'k6';

export let options = {
  vus: 10,
  duration: '10s'
};

export default function () {
  http.get('https://reqres.in/api/users?page=2');
  sleep(1);
}