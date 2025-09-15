CREATE TABLE Alumnos ( 
    ID_Alumno INTEGER PRIMARY KEY AUTOINCREMENT,
    Nombre TEXT NOT NULL,
    Apellido TEXT NOT NULL,
    Fecha_Nacimiento DATE,
    Email TEXT UNIQUE
);

CREATE TABLE Materias (
    ID_Materia INTEGER PRIMARY KEY AUTOINCREMENT,
    Nombre_Materia TEXT NOT NULL UNIQUE,
    Creditos INTEGER
);

CREATE TABLE Docentes (
    ID_Docente INTEGER PRIMARY KEY AUTOINCREMENT,
    Nombre TEXT NOT NULL,
    Apellido TEXT NOT NULL,
    Email TEXT UNIQUE
);

CREATE TABLE Notas (
    ID_Nota INTEGER PRIMARY KEY AUTOINCREMENT,
    ID_Alumno INTEGER NOT NULL,
    ID_Materia INTEGER NOT NULL,
    ID_Docente INTEGER NOT NULL,
    Calificacion REAL NOT NULL,
    Fecha_Evaluacion DATE NOT NULL,
    FOREIGN KEY (ID_Alumno) REFERENCES Alumnos(ID_Alumno),
    FOREIGN KEY (ID_Materia) REFERENCES Materias(ID_Materia),
    FOREIGN KEY (ID_Docente) REFERENCES Docentes(ID_Docente)
);
