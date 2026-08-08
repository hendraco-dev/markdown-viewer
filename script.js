class MarkdownViewer {
    constructor() {
        this.initElements();
        this.initEventListeners();
        this.initTheme();
        this.initMermaid();
        this.currentView = 'preview';
    }

    initElements() {
        this.fileInput = document.getElementById('fileInput');
        this.dragDropArea = document.getElementById('dragDropArea');
        this.contentSection = document.getElementById('contentSection');
        this.fileName = document.getElementById('fileName');
        this.fileSize = document.getElementById('fileSize');
        this.markdownPreview = document.getElementById('markdownPreview');
        this.markdownSource = document.getElementById('markdownSource');
        this.sourceCode = document.getElementById('sourceCode');
        this.previewBtn = document.getElementById('previewBtn');
        this.sourceBtn = document.getElementById('sourceBtn');
        this.splitBtn = document.getElementById('splitBtn');
        this.themeToggle = document.getElementById('themeToggle');
        this.clearBtn = document.getElementById('clearBtn');
        this.exportPdfBtn = document.getElementById('exportPdfBtn');
    }

    initEventListeners() {
        // File input
        this.fileInput.addEventListener('change', (e) => this.handleFileSelect(e));
        
        // Drag and drop
        this.dragDropArea.addEventListener('click', () => this.fileInput.click());
        this.dragDropArea.addEventListener('dragover', (e) => this.handleDragOver(e));
        this.dragDropArea.addEventListener('dragleave', (e) => this.handleDragLeave(e));
        this.dragDropArea.addEventListener('drop', (e) => this.handleFileDrop(e));

        // View toggle buttons
        this.previewBtn.addEventListener('click', () => this.setView('preview'));
        this.sourceBtn.addEventListener('click', () => this.setView('source'));
        this.splitBtn.addEventListener('click', () => this.setView('split'));

        // Theme toggle
        this.themeToggle.addEventListener('click', () => this.toggleTheme());

        // Clear button
        this.clearBtn.addEventListener('click', () => this.clearContent());

        // Export PDF button
        this.exportPdfBtn.addEventListener('click', () => this.exportToPDF());
    }

    initTheme() {
        const savedTheme = localStorage.getItem('markdown-viewer-theme') || 'light';
        this.setTheme(savedTheme);
    }

    initMermaid() {
        // Configurar Mermaid con soporte completo incluyendo C4
        mermaid.initialize({
            startOnLoad: false,
            theme: 'default',
            securityLevel: 'loose', // Necesario para C4 diagrams
            fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
            flowchart: {
                useMaxWidth: true,
                htmlLabels: true
            },
            c4: {
                diagramMarginX: 50,
                diagramMarginY: 10,
                c4ShapeMargin: 50,
                c4ShapePadding: 20,
                width: 216,
                height: 60,
                boxMargin: 10,
                useMaxWidth: true
            },
            sequence: {
                useMaxWidth: true
            },
            gantt: {
                useMaxWidth: true
            },
            journey: {
                useMaxWidth: true
            }
        });
    }

    handleFileSelect(event) {
        const file = event.target.files[0];
        if (file) {
            this.processFile(file);
        }
    }

    handleDragOver(event) {
        event.preventDefault();
        this.dragDropArea.classList.add('drag-over');
    }

    handleDragLeave(event) {
        event.preventDefault();
        this.dragDropArea.classList.remove('drag-over');
    }

    handleFileDrop(event) {
        event.preventDefault();
        this.dragDropArea.classList.remove('drag-over');
        
        const files = event.dataTransfer.files;
        if (files.length > 0) {
            this.processFile(files[0]);
        }
    }

    async processFile(file) {
        // Validar tipo de archivo
        if (!this.isMarkdownFile(file)) {
            this.showError('Por favor selecciona un archivo Markdown (.md, .markdown, .txt)');
            return;
        }

        try {
            this.showLoading();
            
            const content = await this.readFile(file);
            this.displayFile(file, content);
            
        } catch (error) {
            this.showError('Error al leer el archivo: ' + error.message);
        }
    }

    isMarkdownFile(file) {
        const allowedExtensions = ['.md', '.markdown', '.txt'];
        const fileName = file.name.toLowerCase();
        return allowedExtensions.some(ext => fileName.endsWith(ext));
    }

    readFile(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => resolve(e.target.result);
            reader.onerror = (e) => reject(new Error('Error al leer el archivo'));
            reader.readAsText(file, 'UTF-8');
        });
    }

    displayFile(file, content) {
        // Mostrar información del archivo
        this.fileName.textContent = file.name;
        this.fileSize.textContent = this.formatFileSize(file.size);
        this.currentFileName = file.name.replace(/\.[^/.]+$/, ""); // Guardar nombre sin extensión

        // Procesar y mostrar contenido
        this.displayMarkdown(content);
        
        // Mostrar sección de contenido y botón de exportar
        this.contentSection.style.display = 'block';
        this.exportPdfBtn.style.display = 'inline-flex';
        this.contentSection.scrollIntoView({ behavior: 'smooth' });
    }

    displayMarkdown(content) {
        // Configurar marked con opciones de seguridad
        marked.setOptions({
            highlight: function(code, lang) {
                if (Prism.languages[lang]) {
                    return Prism.highlight(code, Prism.languages[lang], lang);
                }
                return code;
            },
            breaks: true,
            gfm: true
        });

        // Renderizar markdown a HTML
        const htmlContent = marked.parse(content);
        this.markdownPreview.innerHTML = htmlContent;

        // Mostrar código fuente
        this.sourceCode.textContent = content;
        
        // Aplicar resaltado de sintaxis al código fuente
        Prism.highlightElement(this.sourceCode);

        // Aplicar resaltado a bloques de código en la vista previa
        this.highlightCodeBlocks();

        // Procesar diagramas Mermaid
        this.processMermaidDiagrams();
    }

    highlightCodeBlocks() {
        const codeBlocks = this.markdownPreview.querySelectorAll('pre code');
        codeBlocks.forEach(block => {
            Prism.highlightElement(block);
        });
    }

    async processMermaidDiagrams() {
        // Buscar bloques de código con lenguaje mermaid
        const mermaidBlocks = this.markdownPreview.querySelectorAll('pre code.language-mermaid');
        
        for (let i = 0; i < mermaidBlocks.length; i++) {
            const block = mermaidBlocks[i];
            const mermaidCode = block.textContent.trim();
            
            // Detectar si es un diagrama grande (C4, etc.)
            const isLargeDiagram = this.isLargeDiagram(mermaidCode);
            
            try {
                // Crear un contenedor para el diagrama
                const diagramId = `mermaid-diagram-${Date.now()}-${i}`;
                const diagramContainer = document.createElement('div');
                diagramContainer.className = isLargeDiagram ? 'mermaid large-diagram' : 'mermaid';
                diagramContainer.id = diagramId;
                
                // Limpiar el código antes de renderizar
                const cleanedCode = this.cleanMermaidCode(mermaidCode);
                
                // Renderizar el diagrama Mermaid
                const { svg } = await mermaid.render(diagramId + '-svg', cleanedCode);
                diagramContainer.innerHTML = svg;
                
                // Agregar indicador de tipo de diagrama
                if (this.isDiagramType(mermaidCode, ['C4Context', 'C4Container', 'C4Component'])) {
                    diagramContainer.setAttribute('data-diagram-type', 'c4');
                }
                
                // Reemplazar el bloque de código con el diagrama
                const preElement = block.closest('pre');
                preElement.parentNode.replaceChild(diagramContainer, preElement);
                
            } catch (error) {
                console.warn('Error renderizando diagrama Mermaid:', error);
                console.warn('Código del diagrama:', mermaidCode);
                
                // Mantener el bloque de código original si hay error
                block.classList.add('mermaid-error');
                
                // Agregar mensaje de error más detallado
                const errorMsg = document.createElement('div');
                errorMsg.className = 'mermaid-error-msg';
                errorMsg.innerHTML = `
                    <strong>⚠️ Error en diagrama Mermaid</strong><br>
                    <small>Tipo detectado: ${this.detectDiagramType(mermaidCode)}</small><br>
                    <small>Error: ${error.message || 'Error de sintaxis'}</small>
                `;
                errorMsg.style.cssText = `
                    color: #ef4444;
                    font-size: 0.875rem;
                    margin-top: 0.5rem;
                    padding: 0.75rem;
                    background-color: var(--surface-color);
                    border-radius: 4px;
                    border-left: 4px solid #ef4444;
                    line-height: 1.4;
                `;
                block.closest('pre').parentNode.insertBefore(errorMsg, block.closest('pre').nextSibling);
            }
        }
    }

    // Método auxiliar para detectar diagramas grandes
    isLargeDiagram(code) {
        const largeKeywords = [
            'C4Context', 'C4Container', 'C4Component',
            'Container_Boundary', 'System_Boundary',
            'UpdateLayoutConfig'
        ];
        return largeKeywords.some(keyword => code.includes(keyword)) || 
               code.split('\n').length > 20;
    }

    // Método auxiliar para limpiar código Mermaid
    cleanMermaidCode(code) {
        return code
            .replace(/```mermaid\s*/g, '')
            .replace(/```\s*$/g, '')
            .trim();
    }

    // Método auxiliar para detectar tipo de diagrama
    detectDiagramType(code) {
        if (code.includes('C4Context')) return 'C4 Context';
        if (code.includes('C4Container')) return 'C4 Container';
        if (code.includes('C4Component')) return 'C4 Component';
        if (code.includes('flowchart')) return 'Flowchart';
        if (code.includes('sequenceDiagram')) return 'Sequence';
        if (code.includes('classDiagram')) return 'Class';
        if (code.includes('stateDiagram')) return 'State';
        if (code.includes('gantt')) return 'Gantt';
        if (code.includes('journey')) return 'User Journey';
        if (code.includes('erDiagram')) return 'Entity Relationship';
        return 'Mermaid';
    }

    // Método auxiliar para verificar tipos específicos
    isDiagramType(code, types) {
        return types.some(type => code.includes(type));
    }

    setView(view) {
        // Remover clases activas
        document.querySelectorAll('.view-toggle .btn').forEach(btn => {
            btn.classList.remove('active');
            btn.classList.remove('btn-primary');
            btn.classList.add('btn-secondary');
        });

        // Ocultar todas las vistas
        this.markdownPreview.style.display = 'none';
        this.markdownSource.style.display = 'none';
        document.body.classList.remove('split-view');

        this.currentView = view;

        switch (view) {
            case 'preview':
                this.markdownPreview.style.display = 'block';
                this.previewBtn.classList.add('active', 'btn-primary');
                this.previewBtn.classList.remove('btn-secondary');
                break;
            case 'source':
                this.markdownSource.style.display = 'block';
                this.sourceBtn.classList.add('active', 'btn-primary');
                this.sourceBtn.classList.remove('btn-secondary');
                break;
            case 'split':
                this.markdownPreview.style.display = 'block';
                this.markdownSource.style.display = 'block';
                document.body.classList.add('split-view');
                this.splitBtn.classList.add('active', 'btn-primary');
                this.splitBtn.classList.remove('btn-secondary');
                break;
        }
    }

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        this.setTheme(newTheme);
    }

    setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('markdown-viewer-theme', theme);
        
        const isDark = theme === 'dark';
        this.themeToggle.innerHTML = isDark ? '☀️ Tema Claro' : '🌙 Tema Oscuro';
        
        // Actualizar tema de Prism
        const prismTheme = document.querySelector('.prism-theme');
        if (prismTheme) {
            prismTheme.href = isDark 
                ? 'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/themes/prism-tomorrow.min.css'
                : 'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/themes/prism.min.css';
        }

        // Actualizar tema de Mermaid y re-renderizar diagramas si existen
        const mermaidTheme = isDark ? 'dark' : 'default';
        mermaid.initialize({
            startOnLoad: false,
            theme: mermaidTheme,
            securityLevel: 'loose', // Necesario para C4 diagrams
            fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
            flowchart: {
                useMaxWidth: true,
                htmlLabels: true
            },
            c4: {
                diagramMarginX: 50,
                diagramMarginY: 10,
                c4ShapeMargin: 50,
                c4ShapePadding: 20,
                width: 216,
                height: 60,
                boxMargin: 10,
                useMaxWidth: true
            },
            sequence: {
                useMaxWidth: true
            },
            gantt: {
                useMaxWidth: true
            },
            journey: {
                useMaxWidth: true
            }
        });

        // Re-renderizar diagramas Mermaid existentes con el nuevo tema
        if (this.markdownPreview && this.markdownPreview.innerHTML) {
            this.processMermaidDiagrams();
        }
    }

    clearContent() {
        this.contentSection.style.display = 'none';
        this.exportPdfBtn.style.display = 'none';
        this.fileInput.value = '';
        this.markdownPreview.innerHTML = '';
        this.sourceCode.textContent = '';
        this.fileName.textContent = '';
        this.fileSize.textContent = '';
        this.currentFileName = '';
        
        // Resetear vista a preview
        this.setView('preview');
    }

    showLoading() {
        this.markdownPreview.innerHTML = '<div class="loading">Cargando archivo...</div>';
        this.contentSection.style.display = 'block';
    }

    showError(message) {
        this.markdownPreview.innerHTML = `
            <div style="padding: 2rem; text-align: center; color: var(--text-secondary);">
                <div style="font-size: 2rem; margin-bottom: 1rem;">⚠️</div>
                <p>${message}</p>
            </div>
        `;
        this.contentSection.style.display = 'block';
    }

    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    exportToPDF() {
        // Mostrar instrucciones para exportar correctamente
        alert('📄 INSTRUCCIONES PARA EXPORTAR A PDF:\n\n' +
              '1. Usa el botón "🖨️ Imprimir"\n' +
              '2. En el diálogo de impresión:\n' +
              '   • Destino: "Guardar como PDF"\n' +
              '   • Desactiva: "Encabezados y pies de página"\n' +
              '3. Haz clic en "Guardar"\n\n' +
              '✨ ¡Así obtendrás un PDF perfecto sin fecha, hora ni ruta!');
        
        // Ejecutar la función de imprimir
        this.printDocument();
    }

    printDocument() {
        // Alternativa simple: usar window.print()
        const currentView = this.currentView;
        if (currentView !== 'preview') {
            this.setView('preview');
        }
        
        // Guardar título original
        const originalTitle = document.title;
        
        // Cambiar el título a algo profesional
        document.title = this.currentFileName || 'Documento';
        
        // Agregar clase para imprimir
        document.body.classList.add('printing');
        
        setTimeout(() => {
            window.print();
            
            // Restaurar después de que se cierre el diálogo de impresión
            setTimeout(() => {
                document.body.classList.remove('printing');
                document.title = originalTitle;
                
                if (currentView !== 'preview') {
                    this.setView(currentView);
                }
            }, 100);
        }, 300);
    }

    showSuccessMessage(message) {
        // Crear elemento de mensaje
        const messageEl = document.createElement('div');
        messageEl.textContent = message;
        messageEl.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background-color: #10b981;
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1);
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;

        // Agregar animación
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(style);

        document.body.appendChild(messageEl);

        // Remover después de 3 segundos
        setTimeout(() => {
            messageEl.style.animation = 'slideIn 0.3s ease reverse';
            setTimeout(() => {
                document.body.removeChild(messageEl);
                document.head.removeChild(style);
            }, 300);
        }, 3000);
    }
}

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    new MarkdownViewer();
});

// Prevenir comportamiento por defecto del drag and drop en toda la página
document.addEventListener('dragover', (e) => e.preventDefault());
document.addEventListener('drop', (e) => e.preventDefault());
