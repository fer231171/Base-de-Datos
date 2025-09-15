document.addEventListener('DOMContentLoaded', () => {
    // --- ESTRUCTURA DE DATOS DEL CURSO ---
    const courseData = [
        { 
            id: 1, title: "Fundamentos de BD Relacionales", filePath: "modulo_1.html", 
            description: "Comienza aquí. Aprende los conceptos esenciales de las bases de datos relacionales, qué son las tablas, las claves y el modelo entidad-relación.",
            quiz: [
                { q: "¿Qué es una base de datos?", o: ["Un programa para escribir texto", "Una colección organizada de datos estructurados", "Una hoja de cálculo simple"], a: 1 },
                { q: "¿Qué significa SQL?", o: ["Structured Question Language", "Simple Query Logic", "Structured Query Language"], a: 2 },
                { q: "En el modelo relacional, los datos se organizan en...", o: ["Documentos de texto", "Archivos sueltos", "Tablas con filas y columnas"], a: 2 },
                { q: "¿Cuál es el propósito principal de una Clave Primaria (PK)?", o: ["Realizar cálculos matemáticos", "Identificar de forma única cada registro en una tabla", "Conectar con una página web"], a: 1 },
                { q: "Una 'Fila' en una tabla también se conoce como...", o: ["Atributo o Campo", "Tupla o Registro", "Relación"], a: 1 },
                { q: "Para vincular dos tablas en una base de datos relacional, se utiliza una...", o: ["Clave Foránea (FK)", "Clave Maestra", "Clave de Enlace"], a: 0 },
                { q: "Un 'Alumno' o 'Producto' en una base de datos serían ejemplos de...", o: ["Relaciones", "Entidades", "Claves"], a: 1 },
                { q: "El sublenguaje de SQL para definir la estructura de la base de datos (crear tablas, etc.) se llama:", o: ["DML (Data Manipulation Language)", "DCL (Data Control Language)", "DDL (Data Definition Language)"], a: 2 },
                { q: "¿Puede una Clave Primaria contener valores nulos?", o: ["Sí, siempre", "No, nunca", "Solo a veces"], a: 1 },
                { q: "La asociación entre dos o más entidades se define como una:", o: ["Tabla", "Relación", "Columna"], a: 1 }
            ]
        },
        { 
            id: 2, title: "Creación y Manipulación (SQL)", filePath: "modulo_2.html", 
            description: "Pasa a la práctica. Descubre cómo crear tablas desde cero y a insertar tus primeros datos utilizando los comandos CREATE TABLE e INSERT INTO en SQL.",
            quiz: [
                { q: "¿Qué comando SQL se usa para crear una nueva tabla?", o: ["MAKE TABLE", "NEW TABLE", "CREATE TABLE"], a: 2 },
                { q: "Para definir una columna que no puede estar vacía, usamos la restricción:", o: ["NOT NULL", "UNIQUE", "PRIMARY KEY"], a: 0 },
                { q: "En la versión de SQLite del código, ¿qué tipo de dato se usa para almacenar un nombre como 'Juan Pérez' y por qué?", o: ["VARCHAR(50), porque limita el espacio y es más eficiente.", "TEXT, porque es el tipo de dato nativo de SQLite para cadenas de texto de cualquier longitud.", "STRING, porque es el estándar en todas las bases de datos."], a: 1 },
                { q: "El comando para añadir nuevos registros a una tabla es:", o: ["ADD ROW", "INSERT INTO", "UPDATE TABLE"], a: 1 },
                { q: "Si intentas insertar un registro en la tabla `Notas` con un `ID_Alumno` que no existe en la tabla `Alumnos`, ¿qué ocurrirá?", o: ["Funcionará sin problemas", "Se insertará el registro pero con un aviso", "Ocurrirá un error de restricción de clave foránea"], a: 2 },
                { q: "El tipo de dato `VARCHAR(50)` es ideal para almacenar:", o: ["Números enteros", "Fechas", "Cadenas de texto de hasta 50 caracteres"], a: 2 },
                { q: "¿Qué restricción asegura que todos los valores en una columna sean diferentes?", o: ["DIFFERENT", "NOT NULL", "UNIQUE"], a: 2 },
                { q: "Al insertar datos, ¿en qué orden deben llenarse las tablas?", o: ["En cualquier orden", "Primero las tablas que contienen claves foráneas", "Primero las tablas a las que se hace referencia (padre)"], a: 2 },
                { q: "Al usar `INSERT INTO Alumnos (Nombre, Apellido, Email)`, ¿es obligatorio que los `VALUES` sigan ese mismo orden?", o: ["No, el orden de los valores no importa.", "Sí, el orden de los valores debe corresponder exactamente con el orden de las columnas.", "Solo importa el orden de la clave primaria."], a: 1 },
                { q: "¿Cuál es la forma correcta de insertar múltiples registros en una sola sentencia `INSERT INTO`?", o: ["Repetir `INSERT INTO` para cada registro", "Separar los conjuntos de valores con comas", "No es posible insertar múltiples registros a la vez"], a: 1 }
            ]
        },
        { 
            id: 3, title: "Consultas Básicas (SQL)", filePath: "modulo_3.html", 
            description: "El poder de consultar. Domina las consultas básicas con SELECT, aprende a filtrar con WHERE y a ordenar los resultados para encontrar la información que necesitas.",
            quiz: [
                { q: "¿Qué cláusula se usa para especificar la tabla de la que se quieren obtener datos?", o: ["TABLE", "FROM", "IN"], a: 1 },
                { q: "Para seleccionar todas las columnas de una tabla, se utiliza el símbolo:", o: ["#", "*", "&"], a: 1 },
                { q: "¿Qué comando usarías para encontrar todos los alumnos cuyo nombre empieza con 'A'?", o: ["WHERE Nombre LIKE 'A%'", "WHERE Nombre = 'A'", "WHERE Nombre STARTS WITH 'A'"], a: 0 },
                { q: "La cláusula `ORDER BY` por defecto ordena los resultados de forma...", o: ["Aleatoria", "Descendente (DESC)", "Ascendente (ASC)"], a: 2 },
                { q: "¿Cuál es la función de la cláusula `LIMIT`?", o: ["Limitar el acceso a la tabla", "Restringir el número de filas devueltas", "Aumentar la velocidad de la consulta"], a: 1 },
                { q: "Para encontrar materias con créditos entre 3 y 5 (ambos inclusive), usarías:", o: ["WHERE Creditos > 3 AND Creditos < 5", "WHERE Creditos BETWEEN 3 AND 5", "WHERE Creditos IN (3, 5)"], a: 1 },
                { q: "Si quieres obtener los 5 mejores alumnos por calificación, ¿qué combinación de cláusulas usarías?", o: ["GROUP BY Calificacion, LIMIT 5", "ORDER BY Calificacion DESC, LIMIT 5", "WHERE Calificacion > 5"], a: 1 },
                { q: "El operador para 'diferente de' en SQL es:", o: ["!=", "==", "><"], a: 0 },
                { q: "¿Qué cláusula se usa para filtrar los registros que cumplen una condición?", o: ["FILTER", "CONDITION", "WHERE"], a: 2 },
                { q: "Para seleccionar alumnos con ID 1, 5 o 10, la forma más eficiente es:", o: ["WHERE ID_Alumno = 1 OR ID_Alumno = 5 OR ID_Alumno = 10", "WHERE ID_Alumno IN (1, 5, 10)", "Ambas son igual de eficientes"], a: 1 }
            ]
        },
        { 
            id: 4, title: "Consultas Avanzadas (SQL)", filePath: "modulo_4.html", 
            description: "Lleva tus consultas al siguiente nivel. Combina información de múltiples tablas con JOIN y resume tus datos con funciones de agregación como COUNT y AVG.",
            quiz: [
                { q: "¿Qué tipo de JOIN usarías si quieres ver todos los alumnos, tengan o no notas registradas?", o: ["INNER JOIN", "RIGHT JOIN", "LEFT JOIN"], a: 2 },
                { q: "La función de agregación `AVG()` se utiliza para...", o: ["Contar elementos", "Calcular el valor promedio", "Sumar los valores"], a: 1 },
                { q: "¿Qué cláusula se usa para agrupar filas que tienen valores comunes en un conjunto de resumen?", o: ["SORT BY", "GROUP BY", "ORDER BY"], a: 1 },
                { q: "Para filtrar los resultados de una función de agregación (ej: `COUNT(*) > 5`), ¿qué cláusula debes usar?", o: ["WHERE", "FILTER", "HAVING"], a: 2 },
                { q: "Si haces un `INNER JOIN` entre Alumnos y Notas, ¿qué alumnos aparecerán?", o: ["Todos los alumnos", "Solo los alumnos que tienen al menos una nota registrada", "Solo los alumnos que no tienen notas"], a: 1 },
                { q: "¿Cuál de estas NO es una función de agregación?", o: ["SUM()", "LIMIT()", "MAX()"], a: 1 },
                { q: "La cláusula `GROUP BY` se usa casi siempre en conjunto con...", o: ["ORDER BY", "Funciones de agregación", "LEFT JOIN"], a: 1 },
                { q: "La diferencia principal entre `WHERE` y `HAVING` es:", o: ["No hay diferencia, son sinónimos", "`WHERE` filtra antes de agrupar, `HAVING` filtra después de agrupar", "`HAVING` es más rápido que `WHERE`"], a: 1 },
                { q: "Para obtener el número total de alumnos, usarías:", o: ["SUM(Alumnos)", "COUNT(*)", "TOTAL(Alumnos)"], a: 1 },
                { q: "Un `JOIN` se realiza especificando la condición de enlace con la palabra clave...", o: ["LINK", "WITH", "ON"], a: 2 }
            ]
        },
        { 
            id: 5, title: "Modificación y Autoevaluación (SQL)", filePath: "modulo_5.html", 
            description: "Gestiona tus datos como un profesional. Aprende a modificar y eliminar registros de forma segura con UPDATE y DELETE, y pon a prueba todo tu conocimiento de SQL.",
            quiz: [
                { q: "Escribe la consulta para listar el nombre completo y fecha de nacimiento de todos los alumnos, ordenados por fecha de nacimiento ascendente.", o: ["SELECT Nombre, Apellido, Fecha_Nacimiento FROM Alumnos ORDER BY Fecha_Nacimiento ASC;", "SELECT * FROM Alumnos ORDER BY Fecha_Nacimiento;", "SELECT Nombre, Fecha_Nacimiento FROM Alumnos SORT BY Fecha_Nacimiento;"], a: 0 },
                { q: "¿Cuál es la consulta para encontrar el email del docente 'Sofía García'?", o: ["SELECT Email FROM Docentes WHERE Nombre = 'Sofía García';", "SELECT Email FROM Docentes WHERE Nombre = 'Sofía' AND Apellido = 'García';", "SELECT Email WHERE Nombre = 'Sofía García' FROM Docentes;"], a: 1 },
                { q: "Muestra el nombre de las materias que tienen un promedio de calificación inferior a 7.50.", o: ["SELECT M.Nombre_Materia FROM Materias M JOIN Notas N ON M.ID_Materia = N.ID_Materia GROUP BY M.Nombre_Materia HAVING AVG(N.Calificacion) < 7.50;", "SELECT Nombre_Materia FROM Notas WHERE AVG(Calificacion) < 7.50;", "SELECT M.Nombre_Materia FROM Materias M WHERE AVG(N.Calificacion) < 7.50;"], a: 0 },
                { q: "¿Cuál es la consulta para obtener la calificación promedio de TODAS las notas registradas?", o: ["SELECT AVG(Calificacion) FROM Notas;", "SELECT SUM(Calificacion) / COUNT(Calificacion) FROM Notas;", "Ambas respuestas son correctas."], a: 2 },
                { q: "Comando para cambiar el nombre de la materia 'Historia' a 'Historia Universal':", o: ["UPDATE Materias SET Nombre_Materia = 'Historia Universal' WHERE Nombre_Materia = 'Historia';", "UPDATE Materias CHANGE Nombre_Materia = 'Historia Universal' WHERE Nombre_Materia = 'Historia';", "MODIFY Materias SET Nombre_Materia = 'Historia Universal' WHERE Nombre_Materia = 'Historia';"], a: 0 },
                { q: "Para eliminar un registro de una tabla, se usa:", o: ["REMOVE FROM", "DELETE FROM", "ERASE FROM"], a: 1 },
                { q: "Si ejecutas `DELETE FROM Alumnos;` sin un `WHERE`, ¿qué sucede?", o: ["Se borra el primer alumno", "Da un error de sintaxis", "Se borran todos los alumnos de la tabla"], a: 2 },
                { q: "Para cambiar solo el email del alumno con ID 10, la cláusula `WHERE` sería:", o: ["WHERE Email = 10", "WHERE ID_Alumno = 10", "WHERE Alumno = 10"], a: 1 },
                { q: "En un `UPDATE`, la palabra clave para especificar las columnas a cambiar y sus nuevos valores es:", o: ["VALUES", "CHANGE", "SET"], a: 2 },
                { q: "Para eliminar la materia 'Literatura', ¿cuál sería el primer paso recomendado?", o: ["Eliminar la tabla Materias", "Verificar si hay notas asociadas a 'Literatura' y eliminarlas primero", "Simplemente ejecutar `DELETE FROM Materias WHERE Nombre_Materia = 'Literatura';`"], a: 1 }
            ]
        },
        { 
            id: 6, title: "Fundamentos de BD NoSQL", filePath: "modulo_6.html", 
            description: "Explora un nuevo paradigma. Entiende qué es NoSQL, sus diferencias clave con SQL, y descubre los distintos tipos de bases de datos para el mundo moderno.",
            quiz: [
                { q: "El término NoSQL significa:", o: ["No a SQL", "Not Only SQL", "New SQL"], a: 1 },
                { q: "La principal ventaja de la escalabilidad en NoSQL es que es...", o: ["Vertical (Scale-up)", "Diagonal", "Horizontal (Scale-out)"], a: 2 },
                { q: "Una base de datos que almacena datos en formato JSON o BSON se conoce como:", o: ["Clave-Valor", "Documental", "De Grafos"], a: 1 },
                { q: "Si tu principal prioridad es la consistencia transaccional fuerte (ACID), ¿qué tipo de base de datos deberías elegir generalmente?", o: ["SQL (Relacional)", "NoSQL", "Cualquiera de las dos"], a: 0 },
                { q: "Redis y DynamoDB son ejemplos de bases de datos de tipo:", o: ["Documental", "Clave-Valor", "Columnar"], a: 1 },
                { q: "El modelo de datos en las bases de datos NoSQL es típicamente...", o: ["Rígido y predefinido", "Flexible y dinámico", "Siempre tabular"], a: 1 },
                { q: "Para modelar redes sociales con amigos y conexiones, ¿cuál sería el tipo de base de datos NoSQL más adecuado?", o: ["De Grafos", "Documental", "Clave-Valor"], a: 0 },
                { q: "La escalabilidad vertical (scale-up) significa:", o: ["Añadir más servidores a la red", "Mejorar el hardware de un servidor existente (más RAM, CPU, etc.)", "Reducir el número de servidores"], a: 1 },
                { q: "MongoDB es el ejemplo más popular de base de datos de tipo:", o: ["Relacional", "Documental", "De Grafos"], a: 1 },
                { q: "El concepto 'esquema flexible' implica que:", o: ["No se pueden añadir nuevos campos a los datos", "Cada registro (o documento) puede tener una estructura diferente", "La base de datos no tiene estructura"], a: 1 }
            ]
        },
        { 
            id: 7, title: "Operaciones en MongoDB", filePath: "modulo_7.html", 
            description: "Sumérgete en el modelo documental con MongoDB. Aprende a realizar las operaciones más comunes para crear, leer, actualizar y eliminar datos.",
            quiz: [
                { q: "En MongoDB, un conjunto de documentos se almacena en una...", o: ["Tabla", "Colección", "Fila"], a: 1 },
                { q: "El comando para seleccionar o crear una base de datos en la shell de mongo es:", o: ["CREATE DATABASE", "SELECT DATABASE", "use"], a: 2 },
                { q: "¿Qué método se utiliza para insertar un único documento?", o: ["insert()", "insertOne()", "addDoc()"], a: 1 },
                { q: "Para encontrar documentos, se usa el método `find()`. ¿Cómo encontrarías todos los productos de la categoría 'libros'?", o: ["db.productos.find({ categoria: 'libros' })", "db.productos.find('categoria = libros')", "SELECT * FROM productos WHERE categoria = 'libros'"], a: 0 },
                { q: "El operador de consulta para 'menor que' (less than) es:", o: ["$less", "$lt", "$below"], a: 1 },
                { q: "Para actualizar un campo en un documento, se suele usar el operador:", o: ["$update", "$change", "$set"], a: 2 },
                { q: "¿Qué hace el comando `db.productos.deleteMany({})`?", o: ["Borra la colección 'productos'", "Borra el primer producto que encuentra", "Borra todos los documentos de la colección 'productos'"], a: 2 },
                { q: "Los datos en MongoDB se almacenan en un formato similar a JSON, llamado:", o: ["SQL-JSON", "BSON", "YML"], a: 1 },
                { q: "Si quieres actualizar todos los productos de la categoría 'electronica' para añadir un campo `rebaja: true`, ¿qué método usarías?", o: ["updateOne()", "updateMany()", "updateAll()"], a: 1 },
                { q: "En MongoDB, el campo `_id` que se genera automáticamente es de tipo:", o: ["Number", "String", "ObjectId"], a: 2 }
            ]
        }
    ];

    // --- ESTADO DE LA APLICACIÓN ---
    let currentModuleIndex = 0;
    let completedModules = new Array(courseData.length).fill(false);

    // --- REFERENCIAS AL DOM ---
    const menuView = document.getElementById('menu-view');
    const courseView = document.getElementById('course-view');
    const moduleGrid = document.getElementById('module-grid');
    const contentArea = document.getElementById('content-area');
    const quizContainer = document.getElementById('quiz-container');
    const progressBar = document.getElementById('progress-bar');
    const progressText = document.getElementById('progress-text');
    const nextBtn = document.getElementById('next-btn');
    const prevBtn = document.getElementById('prev-btn');
    const backToMenuBtn = document.getElementById('back-to-menu-btn');

    // --- FUNCIONES DE RENDERIZADO Y VISTAS ---

    const showMenuView = () => {
        courseView.classList.add('hidden');
        menuView.classList.remove('hidden');
    };

    const showCourseView = (moduleIndex) => {
        menuView.classList.add('hidden');
        courseView.classList.remove('hidden');
        loadModule(moduleIndex);
    };

    const renderMenuView = () => {
        moduleGrid.innerHTML = '';
        courseData.forEach((module, index) => {
            const panel = document.createElement('div');
            panel.className = 'module-panel';
            panel.dataset.moduleIndex = index;
            panel.innerHTML = `
                <div class="panel-header">
                    <span class="module-number">MÓDULO ${module.id}</span>
                    <h3 class="module-title">${module.title}</h3>
                </div>
                <p class="panel-description">${module.description}</p>
            `;
            panel.addEventListener('click', () => showCourseView(index));
            moduleGrid.appendChild(panel);
        });
    };

    // --- FUNCIONES DEL CURSO ---

    const loadModule = (index) => {
        currentModuleIndex = index;
        const module = courseData[index];

        fetch(module.filePath)
            .then(response => response.ok ? response.text() : Promise.reject('Error de red'))
            .then(html => { contentArea.innerHTML = html; })
            .catch(error => {
                console.error('Error al cargar el módulo:', error);
                contentArea.innerHTML = `<p class="incorrect">Error al cargar el contenido del módulo.</p>`;
            });

        contentArea.classList.remove('hidden');
        quizContainer.innerHTML = '';
        quizContainer.classList.add('hidden');
        updateNavigation();
    };

    const renderQuiz = (moduleIndex) => {
        document.getElementById('main-content').scrollTop = 0;
        const module = courseData[moduleIndex];
        contentArea.classList.add('hidden');
        quizContainer.classList.remove('hidden');
        quizContainer.innerHTML = '';
        const quizForm = document.createElement('form');
        quizForm.id = 'quiz-form';
        module.quiz.forEach((q, i) => {
            const questionDiv = document.createElement('div');
            questionDiv.className = 'question';
            questionDiv.innerHTML = `<p>${i + 1}. ${q.q}</p>`;
            const optionsDiv = document.createElement('div');
            optionsDiv.className = 'options';
            q.o.forEach((option, optIndex) => {
                const label = document.createElement('label');
                const input = document.createElement('input');
                input.type = 'radio';
                input.name = `question${i}`;
                input.value = optIndex;
                input.required = true;
                label.appendChild(input);
                label.append(` ${option}`);
                optionsDiv.appendChild(label);
            });
            questionDiv.appendChild(optionsDiv);
            quizForm.appendChild(questionDiv);
        });
        const submitButton = document.createElement('button');
        submitButton.type = 'submit';
        submitButton.textContent = 'Corregir Test';
        quizForm.appendChild(submitButton);
        const feedbackDiv = document.createElement('div');
        feedbackDiv.id = 'quiz-feedback';
        quizForm.addEventListener('submit', (e) => {
            e.preventDefault();
            checkQuiz(moduleIndex, new FormData(quizForm));
        });
        quizContainer.appendChild(quizForm);
        quizContainer.appendChild(feedbackDiv);
    };

    const checkQuiz = (moduleIndex, formData) => {
        const module = courseData[moduleIndex];
        let score = 0;
        const feedbackDiv = document.getElementById('quiz-feedback');
        const incorrectAnswers = [];
        module.quiz.forEach((q, index) => {
            const userAnswerIndex = parseInt(formData.get(`question${index}`), 10);
            if (userAnswerIndex === q.a) {
                score++;
            } else {
                incorrectAnswers.push({ question: q.q, userAnswer: q.o[userAnswerIndex] || "No respondida", correctAnswer: q.o[q.a] });
            }
        });
        const percentage = (score / module.quiz.length) * 100;
        let feedbackHTML = `<h3>Resultados</h3><p>Has acertado ${score} de ${module.quiz.length} (${percentage.toFixed(2)}%).</p>`;
        if (percentage >= 60) {
            feedbackHTML += '<p class="correct">¡Excelente! Has aprobado este módulo.</p>';
            if (!completedModules[moduleIndex]) {
                completedModules[moduleIndex] = true;
                updateProgress();
            }
        } else {
            feedbackHTML += '<p class="incorrect">Necesitas repasar para aprobar.</p>';
        }
        if (incorrectAnswers.length > 0) {
            feedbackHTML += '<h4>Detalle de tus errores:</h4>';
            const errorList = document.createElement('ul');
            errorList.className = 'error-list';
            incorrectAnswers.forEach(err => {
                const listItem = document.createElement('li');
                listItem.innerHTML = `<strong>Pregunta:</strong> ${err.question}<br><em>Tu respuesta:</em> <span class="incorrect-answer">${err.userAnswer}</span><br><em>Respuesta correcta:</em> <span class="correct-answer">${err.correctAnswer}</span>`;
                errorList.appendChild(listItem);
            });
            feedbackHTML += errorList.outerHTML;
        }
        feedbackDiv.innerHTML = feedbackHTML;
        const backButton = document.createElement('button');
        backButton.textContent = 'Volver al Módulo';
        backButton.onclick = () => loadModule(moduleIndex);
        feedbackDiv.appendChild(backButton);
        document.getElementById('quiz-form').remove();
        updateNavigation(); // Actualizar estado de los botones de navegación
    };

    const updateNavigation = () => {
        // Botón Anterior: se muestra si no es el primer módulo
        prevBtn.classList.toggle('hidden', currentModuleIndex === 0);

        const isLastModule = currentModuleIndex === courseData.length - 1;
        // Botón Siguiente: se oculta si es el último módulo
        nextBtn.classList.toggle('hidden', isLastModule);

        // Lógica de bloqueo para el botón Siguiente
        if (!isLastModule) {
            const isCurrentModuleCompleted = completedModules[currentModuleIndex];
            nextBtn.disabled = !isCurrentModuleCompleted;
        } else {
            // Si estamos en el último módulo, el botón "Siguiente" está oculto, así que no importa su estado
            nextBtn.disabled = true;
        }
    };

    const updateProgress = () => {
        const completedCount = completedModules.filter(b => b).length;
        const progress = (completedCount / courseData.length) * 100;
        progressBar.style.width = `${progress}%`;
        progressText.textContent = `Progreso: ${Math.round(progress)}%`;
    };

    // --- INICIALIZACIÓN Y EVENTOS ---
    function init() {
        renderMenuView();
        setupEventListeners();
        updateProgress();
    }

    function setupEventListeners() {
        nextBtn.addEventListener('click', () => {
            if (currentModuleIndex < courseData.length - 1) loadModule(currentModuleIndex + 1);
        });
        prevBtn.addEventListener('click', () => {
            if (currentModuleIndex > 0) loadModule(currentModuleIndex - 1);
        });
        contentArea.addEventListener('click', (event) => {
            if (event.target.matches('.quiz-start-btn')) {
                const moduleIndex = parseInt(event.target.dataset.moduleIndex, 10);
                renderQuiz(moduleIndex);
            }
        });
        backToMenuBtn.addEventListener('click', showMenuView);
    }

    init();
});