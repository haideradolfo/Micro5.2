import { Eureka } from 'eureka-js-client';

export const eurekaClient = (port: number) => {
  const hostName = process.env.HOSTNAME || 'localhost';
  const eurekaHost = process.env.EUREKA_HOST || 'localhost';
  
  return new Eureka({
    instance: {
      app: 'gestion-personnel',
      instanceId: `gestion-personnel:${port}`,
      hostName: hostName,
      ipAddr: hostName, // Eureka use hostname to resolve in docker
      port: {
        '$': port,
        '@enabled': true,
      },
      vipAddress: 'gestion-personnel',
      dataCenterInfo: {
        '@class': 'com.netflix.appinfo.InstanceInfo$DefaultDataCenterInfo',
        name: 'MyOwn',
      },
    },
    eureka: {
      host: eurekaHost,
      port: 8761,
      servicePath: '/eureka/apps/',
    },
  });
};
