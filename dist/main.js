"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const swagger_1 = require("@nestjs/swagger");
async function bootstrap() {
    try {
        const app = await core_1.NestFactory.create(app_module_1.AppModule, {
            logger: ['error', 'warn', 'log'],
        });
        app.enableCors();
        console.log('Configurando Swagger...');
        const config = new swagger_1.DocumentBuilder()
            .setTitle('Medicina Prepaga API')
            .setDescription('API for managing affiliates, doctors, and appointment scheduling')
            .setVersion('1.0')
            .build();
        const document = swagger_1.SwaggerModule.createDocument(app, config);
        swagger_1.SwaggerModule.setup('api/docs', app, document);
        console.log('Swagger configurado correctamente');
        const port = process.env.PORT || 3000;
        await app.listen(port);
        console.log(`Backend corriendo en el puerto ${port}`);
        console.log(`Documentación Swagger disponible en http://localhost:${port}/api/docs`);
    }
    catch (error) {
        console.error('Error durante el bootstrap:', error);
        throw error;
    }
}
bootstrap();
//# sourceMappingURL=main.js.map