import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller';
import { Client, ClientsModule, Transport } from '@nestjs/microservices';
import { envs } from 'src/config';


@Module({
  controllers: [ProductsController],
  providers: [],
  imports: [
    ClientsModule.register([
      {
        name: 'PRODUCTS_SERVICE',
        transport: Transport.TCP,
        options: {
          host: envs.productsMicroservice,
          port: envs.productsMicroservicePort,
        },
      },
    ]),
  ],
})
export class ProductsModule {}
