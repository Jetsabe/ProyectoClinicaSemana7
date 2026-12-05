## 🔄 Ciclo de vida de una petición (`POST /citas`)

Cuando un cliente solicita crear una cita, NestJS procesa la petición atravesando las siguientes capas en orden:

1. **Seguridad (`JwtAuthGuard` / `RolesGuard`):** Valida que la sesión (token JWT) sea auténtica y que el rol del usuario tenga autorización para ejecutar la acción.
2. **Monitoreo de entrada (`LoggingInterceptor`):** Inicia el conteo de tiempo en cuanto la petición supera la seguridad.
3. **Validación de datos (`ValidationPipe`):** Verifica que el cuerpo (`body`) de la petición cumpla estrictamente con la estructura y reglas definidas en el DTO.
4. **Lógica de negocio (`CitasController` → `CitasService`):** El controlador delega la tarea al servicio, donde se aplican las reglas de la clínica, se consulta `PacientesService` y se persiste la cita.
5. **Monitoreo de salida (`LoggingInterceptor`):** Intercepta la respuesta antes de enviarla al cliente para calcular y registrar el tiempo total de ejecución.
6. **Manejo de errores (`PrismaExceptionFilter`):** Actúa como red de seguridad ante fallos de base de datos; si Prisma lanza una excepción durante el proceso, la captura y la traduce a una respuesta HTTP clara y controlada.
