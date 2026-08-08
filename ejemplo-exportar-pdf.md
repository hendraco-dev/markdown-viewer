# 📄 Ejemplo de Exportación a PDF

Este archivo de ejemplo muestra todas las características que se preservan al exportar a PDF.

## 🎨 Estilos de Texto

Este es un párrafo normal con **texto en negrita**, *texto en cursiva*, y ***texto en negrita y cursiva***.

También puedes usar ~~texto tachado~~ y `código inline` en tus documentos.

## 📝 Listas

### Lista ordenada:
1. Primer elemento
2. Segundo elemento
3. Tercer elemento
   1. Sub-elemento 3.1
   2. Sub-elemento 3.2

### Lista desordenada:
- Elemento A
- Elemento B
  - Sub-elemento B.1
  - Sub-elemento B.2
- Elemento C

## 💻 Código con Resaltado de Sintaxis

### JavaScript:
```javascript
function saludar(nombre) {
    console.log(`¡Hola, ${nombre}!`);
    return `Bienvenido al visualizador`;
}

const usuario = "Desarrollador";
saludar(usuario);
```

### Python:
```python
def calcular_factorial(n):
    """Calcula el factorial de un número"""
    if n <= 1:
        return 1
    return n * calcular_factorial(n - 1)

resultado = calcular_factorial(5)
print(f"El factorial es: {resultado}")
```

### SQL:
```sql
SELECT 
    usuarios.nombre,
    usuarios.email,
    COUNT(pedidos.id) as total_pedidos
FROM usuarios
LEFT JOIN pedidos ON usuarios.id = pedidos.usuario_id
WHERE usuarios.activo = true
GROUP BY usuarios.id
ORDER BY total_pedidos DESC;
```

## 📊 Tablas

| Característica | Antes | Ahora |
|----------------|-------|-------|
| Estilos CSS | ❌ | ✅ |
| Diagramas Mermaid | ❌ | ✅ |
| Resaltado de código | ❌ | ✅ |
| Formato completo | ❌ | ✅ |

## 💬 Citas

> "La mejor forma de predecir el futuro es inventarlo."
> 
> — Alan Kay

> **Nota importante:** Este visualizador preserva todo el formato visual al exportar a PDF, incluyendo esta cita con su estilo especial.

## 🔗 Enlaces

Visita [GitHub](https://github.com) para más proyectos increíbles.

## 🎯 Diagramas Mermaid

### Diagrama de Flujo Simple:

```mermaid
flowchart LR
    A[Inicio] --> B{¿Cargar MD?}
    B -->|Sí| C[Visualizar]
    B -->|No| D[Esperar]
    C --> E[Exportar PDF]
    E --> F[Descargar]
    D --> B
```

### Diagrama de Secuencia:

```mermaid
sequenceDiagram
    participant U as Usuario
    participant V as Visualizador
    participant P as html2pdf
    
    U->>V: Cargar archivo.md
    V->>V: Renderizar HTML
    V->>V: Aplicar estilos CSS
    U->>V: Clic en "Exportar PDF"
    V->>P: Capturar HTML+CSS
    P->>P: Generar PDF
    P->>U: Descargar archivo.pdf
```

### Diagrama de Gantt:

```mermaid
gantt
    title Plan de Implementación
    dateFormat YYYY-MM-DD
    section Desarrollo
    Diseño UI           :done, 2024-01-01, 7d
    Implementar Vista   :done, 2024-01-08, 10d
    Agregar Mermaid     :done, 2024-01-18, 5d
    Exportar PDF        :active, 2024-01-23, 3d
    section Testing
    Pruebas Unitarias   :2024-01-26, 4d
    Pruebas de Usuario  :2024-01-30, 3d
```

## ✨ Componentes Especiales

### Lista de Tareas:
- [x] Implementar visualizador MD
- [x] Agregar soporte Mermaid
- [x] Crear exportación PDF
- [ ] Agregar tabla de contenidos
- [ ] Implementar búsqueda

### Tabla Compleja:

| Navegador | Versión Mínima | Soporte CSS | Soporte PDF | Calidad |
|-----------|----------------|-------------|-------------|---------|
| Chrome    | 80+            | ✅ Completo | ✅ Excelente | ⭐⭐⭐⭐⭐ |
| Firefox   | 75+            | ✅ Completo | ✅ Buena     | ⭐⭐⭐⭐ |
| Safari    | 13+            | ✅ Completo | ✅ Buena     | ⭐⭐⭐⭐ |
| Edge      | 80+            | ✅ Completo | ✅ Excelente | ⭐⭐⭐⭐⭐ |

## 🎨 Diagrama de Arquitectura C4

```mermaid
C4Context
    title Sistema de Documentación (Nivel Contexto)
    
    Person(usuario, "Usuario", "Persona que necesita<br/>documentar proyectos")
    
    System(visualizador, "Visualizador MD", "Aplicación web para<br/>visualizar y exportar Markdown")
    
    System_Ext(cdn, "CDN", "Bibliotecas externas:<br/>Marked, Prism, Mermaid")
    
    Rel(usuario, visualizador, "Carga archivos MD y<br/>exporta a PDF", "HTTPS")
    Rel(visualizador, cdn, "Obtiene librerías", "HTTPS")
```

## 📈 Más Diagramas

### Diagrama de Estado:

```mermaid
stateDiagram-v2
    [*] --> Inicial
    Inicial --> Cargado: Seleccionar archivo
    Cargado --> Visualizando: Procesar MD
    Visualizando --> Exportando: Clic exportar
    Exportando --> Completado: PDF generado
    Completado --> Inicial: Limpiar
    Visualizando --> Inicial: Limpiar
```

### Diagrama de Clases:

```mermaid
classDiagram
    class MarkdownViewer {
        +FileReader fileInput
        +HTMLElement preview
        +String currentFileName
        +initElements()
        +displayFile(file)
        +exportToPDF()
        +toggleTheme()
    }
    
    class PDFExporter {
        +html2pdf library
        +generatePDF(content)
        +applyStyles()
    }
    
    class MermaidRenderer {
        +renderDiagram(code)
        +detectType(code)
    }
    
    MarkdownViewer --> PDFExporter
    MarkdownViewer --> MermaidRenderer
```

## 🎯 Ventajas de Este Visualizador

1. **Formato Preservado**: Todo lo que ves es lo que obtienes en el PDF
2. **Diagramas Incluidos**: Los diagramas Mermaid se exportan como imágenes
3. **Estilos Profesionales**: Colores y fuentes se mantienen
4. **Alta Calidad**: Exportación en alta resolución
5. **Fácil de Usar**: Un solo clic para exportar

## 🔥 Características Técnicas

### Configuración del PDF:
- **Formato**: A4 vertical
- **Márgenes**: 10mm en todos los lados
- **Escala**: 2x para mejor calidad
- **Compresión**: Activada para archivos más ligeros

### Saltos de Página Inteligentes:
El sistema evita cortar estos elementos:
- Títulos y encabezados
- Bloques de código
- Tablas completas
- Diagramas Mermaid
- Imágenes

## 🎉 Conclusión

Este visualizador resuelve el problema de perder formato al convertir Markdown a PDF. Ahora puedes:

✅ Ver tus documentos con estilo profesional  
✅ Incluir diagramas complejos de arquitectura  
✅ Exportar a PDF sin perder calidad visual  
✅ Compartir documentación con formato perfecto  

---

**Instrucciones de prueba:**
1. Abre este archivo en el visualizador
2. Observa todos los elementos con formato
3. Haz clic en "📄 Exportar a PDF"
4. Compara el PDF descargado con lo que ves en pantalla
5. ¡Disfruta del resultado! 🎊

