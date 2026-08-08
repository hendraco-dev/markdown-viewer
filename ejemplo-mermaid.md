# Ejemplos de Diagramas Mermaid

Este archivo contiene varios ejemplos de diagramas Mermaid que puedes usar para probar el visualizador.

## 1. Diagrama de Flujo

```mermaid
flowchart TD
    A[Inicio] --> B{¿Es usuario registrado?}
    B -->|Sí| C[Mostrar dashboard]
    B -->|No| D[Mostrar página de registro]
    D --> E[Usuario se registra]
    E --> F[Enviar email de confirmación]
    F --> G[Usuario confirma email]
    G --> C
    C --> H[Fin]
```

## 2. Diagrama de Secuencia

```mermaid
sequenceDiagram
    participant U as Usuario
    participant A as Aplicación
    participant DB as Base de Datos
    participant E as Email Service
    
    U->>A: Solicita registro
    A->>DB: Verifica si usuario existe
    DB-->>A: Usuario no existe
    A->>DB: Crea nuevo usuario
    DB-->>A: Usuario creado
    A->>E: Envía email de bienvenida
    E-->>U: Email enviado
    A-->>U: Registro exitoso
```

## 3. Diagrama de Clases

```mermaid
classDiagram
    class Usuario {
        +String nombre
        +String email
        +String password
        +Date fechaRegistro
        +login()
        +logout()
        +cambiarPassword()
    }
    
    class Producto {
        +String nombre
        +Float precio
        +String descripcion
        +Integer stock
        +actualizar()
        +eliminar()
    }
    
    class Pedido {
        +Date fecha
        +Float total
        +String estado
        +crear()
        +cancelar()
        +procesar()
    }
    
    Usuario ||--o{ Pedido : realiza
    Pedido }o--|| Producto : contiene
```

## 4. Diagrama de Estados

```mermaid
stateDiagram-v2
    [*] --> Inactivo
    Inactivo --> Activo : activar()
    Activo --> Procesando : procesar()
    Procesando --> Completado : finalizar()
    Procesando --> Error : fallo()
    Error --> Inactivo : reiniciar()
    Completado --> [*]
    Activo --> Inactivo : desactivar()
```

## 5. Diagrama de Gantt

```mermaid
gantt
    title Cronograma del Proyecto
    dateFormat  YYYY-MM-DD
    section Análisis
    Requisitos           :a1, 2024-01-01, 30d
    Diseño              :after a1, 20d
    section Desarrollo
    Backend             :2024-02-01, 45d
    Frontend            :2024-02-15, 30d
    section Testing
    Pruebas unitarias   :2024-03-01, 15d
    Pruebas integración :2024-03-10, 10d
    section Despliegue
    Producción          :2024-03-20, 5d
```

## 6. Diagrama de Entidad-Relación

```mermaid
erDiagram
    USUARIO ||--o{ PEDIDO : realiza
    USUARIO {
        int id
        string nombre
        string email
        date fecha_registro
    }
    PEDIDO ||--|{ ITEM_PEDIDO : contiene
    PEDIDO {
        int id
        date fecha
        float total
        string estado
        int usuario_id
    }
    PRODUCTO ||--o{ ITEM_PEDIDO : incluido_en
    PRODUCTO {
        int id
        string nombre
        float precio
        text descripcion
        int stock
    }
    ITEM_PEDIDO {
        int pedido_id
        int producto_id
        int cantidad
        float precio_unitario
    }
```

## 7. Diagrama de Viaje del Usuario

```mermaid
journey
    title Experiencia de Compra Online
    section Descubrimiento
      Buscar productos: 5: Usuario
      Ver detalles: 4: Usuario
      Leer reseñas: 3: Usuario
    section Compra
      Agregar al carrito: 5: Usuario
      Revisar carrito: 4: Usuario
      Proceso de pago: 2: Usuario
      Confirmación: 5: Usuario
    section Post-compra
      Recibir confirmación: 5: Usuario, Sistema
      Seguimiento envío: 4: Usuario, Sistema
      Recibir producto: 5: Usuario
      Dejar reseña: 3: Usuario
```

## Instrucciones de Uso

1. **Carga este archivo** en el visualizador de Markdown
2. **Cambia entre vistas** para ver cómo se renderizan los diagramas
3. **Prueba el tema oscuro** para ver cómo se adaptan los diagramas
4. **Explora la vista dividida** para ver el código y el resultado al mismo tiempo

¡Los diagramas deberían renderizarse automáticamente como gráficos interactivos!
