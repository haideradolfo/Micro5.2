import { Eureka } from 'eureka-js-client';

export const eurekaClient = (port: number) => {
  return new Eureka({
    instance: {
      app: 'gestion-personnel',
      instanceId: `gestion-personnel:${port}`,
      hostName: 'localhost',
      ipAddr: '127.0.0.1',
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
      host: 'localhost',
      port: 8761,
      servicePath: '/eureka/apps/',
    },
  });
};
