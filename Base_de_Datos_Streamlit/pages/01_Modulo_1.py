import streamlit as st

st.set_page_config(page_title="Módulo 1: Fundamentos", page_icon="1️⃣")

st.title("Módulo 1: Fundamentos de Bases de Datos Relacionales")

st.header("¿Qué es una base de datos?")
st.markdown("""
En su forma más simple, una base de datos 🗃️ es una colección organizada de información estructurada, o datos, típicamente almacenada electrónicamente en un sistema informático. Está controlada por un Sistema de Gestión de Bases de Datos (DBMS). Juntos, forman el sistema de base de datos.
""")

st.divider()

st.header("¿Qué es una base de datos relacional?")
st.markdown("""
Es un tipo de base de datos que organiza los datos en una o más tablas (o 'relaciones') de columnas y filas. Esta estructura permite identificar y acceder a los puntos de datos en relación con otros datos en el modelo. Utilizan el Lenguaje de Consulta Estructurado (SQL).
""")

st.divider()

st.header("Modelo Entidad-Relación (ER)")
st.markdown("""
Es una forma abstracta de representar los datos. Se basa en dos conceptos principales:
*   **Entidad:** Un objeto del mundo real distinguible de otros (ej: Alumno, Materia).
*   **Relación:** Una asociación entre dos o más entidades (ej: un Alumno se 'inscribe' en una Materia).

Se representa visualmente mediante un **Diagrama Entidad-Relación**.
""")

st.divider()

st.header("Tablas, Filas y Columnas")
st.markdown("""
*   **Tabla:** Es la estructura fundamental, una colección de datos organizados en filas y columnas. Representa una entidad.
*   **Fila (Tupla o Registro):** Representa una instancia única de la entidad (ej: un alumno específico).
*   **Columna (Atributo o Campo):** Representa una característica o propiedad de la entidad (ej: Nombre, Apellido).
""")

st.divider()

st.header("Claves Primarias y Foráneas")
st.markdown("""
*   **Clave Primaria (Primary Key - PK):** Una columna (o conjunto) con valores únicos para cada fila. Identifica de forma única cada registro y no puede contener valores nulos.
*   **Clave Foránea (Foreign Key - FK):** Una columna (o conjunto) que hace referencia a la Clave Primaria de otra tabla. Establece un vínculo entre las tablas.
""")

st.divider()

st.header("¿Qué es SQL?")
st.markdown("""
SQL (Structured Query Language) es el lenguaje estándar para gestionar y manipular bases de datos relacionales. Se utiliza para:

*   **Crear y modificar la estructura (DDL - Data Definition Language).**
*   **Manipular datos:** insertar, actualizar, eliminar y consultar (DML - Data Manipulation Language).
*   **Controlar el acceso a los datos (DCL - Data Control Language).**
""")

st.divider()

st.header("📝 Examen de Práctica")
st.info("En cuanto me proporciones los 10 ejercicios de práctica, los agregaré aquí en un formato interactivo.")
