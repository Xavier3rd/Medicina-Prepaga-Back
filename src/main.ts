import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  try {
    const app = await NestFactory.create(AppModule, {
      logger: ['error', 'warn', 'log'], // agregamos 'log' temporalmente
    });

    app.enableCors();

    console.log('Configurando Swagger...');

    const config = new DocumentBuilder()
      .setTitle('Medicina Prepaga API')
      .setDescription('API for managing affiliates, doctors, and appointment scheduling')
      .setVersion('1.0')
      .build();
    
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api/docs', app, document);

    console.log('Swagger configurado correctamente');

    const port = process.env.PORT || 3000;
    await app.listen(port);

    console.log(`Backend corriendo en el puerto ${port}`);
    console.log(`Documentación Swagger disponible en http://localhost:${port}/api/docs`);
  } catch (error) {
    console.error('Error durante el bootstrap:', error);
    throw error;
  }
}
bootstrap();