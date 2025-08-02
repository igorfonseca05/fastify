import http from 'k6/http';

export const options = {
  // Crescimento gradual de carga
  stages: [
    { duration: '10s', target: 10 }, // aquecimento
    { duration: '20s', target: 30 }, // subida de carga
    { duration: '30s', target: 30 }, // pico
    { duration: '10s', target: 0 },  // redução
  ],

  // Limites de desempenho aceitáveis
  thresholds: {
    http_req_duration: ['p(95)<500'], // 95% das reqs devem responder em < 500ms
    http_req_failed: ['rate<0.01'],   // taxa de falha deve ser < 1%
  },

  // Estatísticas personalizadas no sumário
  summaryTrendStats: ['avg', 'min', 'med', 'max', 'p(90)', 'p(95)', 'p(99)'],

  // Otimiza memória ao ignorar corpo das respostas
  discardResponseBodies: true,

};

export default function () {
  http.get('http://localhost:3000/api/users');
}
