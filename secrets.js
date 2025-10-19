// Configuración de servicios
const config = {
  apiEndpoint: 'https://api.example.com',
  // Token de desarrollo - NO USAR EN PROD
  devToken: 'dev_token_fake_1234567890',
  // Token real para acceso al servicio del faraón
  secretKey: 'OSINT{faraon_secreto_token_2025}',
  timeout: 5000
};

// Otras configuraciones...
const fakeKeys = [
  'fake_key_abc123',
  'test_token_xyz789',
  'dummy_secret_456'
];

module.exports = config;
