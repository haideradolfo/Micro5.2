import Keycloak from 'keycloak-js';

const keycloak = new Keycloak({
  url: 'http://localhost:9010',
  realm: 'Microservice',
  clientId: 'microservice-client',
});

export default keycloak;
