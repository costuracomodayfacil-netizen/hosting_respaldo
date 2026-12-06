class Alumno: 
    def __init__(self, nombre, edad, area, nivel_especialidad, direccion): 
        self.nombre = nombre 
        self.edad = edad 
        self.area = area   
        self.nivel_especialidad = nivel_especialidad   
        self.direccion = direccion
        
    def __str__(self): 
        return (f"Nombre: {self.nombre} | Edad: {self.edad} años | " 
                f"Área: {self.area} ({self.nivel_especialidad}) | Dirección: {self.direccion}") 
 
 
class UnidadEducativa: 
    def __init__(self, nombre_escuela): 
        self.nombre_escuela = nombre_escuela 
        self.lista_alumnos = [] 
 
    def obtener_edad(self): 
        while True: 
            try: 
                edad = int(input("Edad: ")) 
                if edad > 0: 
                    return edad 
                print("❌ Por favor, introduce una edad mayor a 0.") 
            except ValueError: 
                print("❌ Por favor, introduce un número válido para la edad.") 
 
    def obtener_nivel_humanistico(self): 
        print("\n--- Seleccione el Nivel Humanístico ---") 
        print("1. Avanzado") 
        print("2. Complementario") 
        print("3. Especializado") 
        while True: 
            opc = input("Opción (1-3): ").strip() 
            if opc == "1": return "Avanzado" 
            if opc == "2": return "Complementario" 
            if opc == "3": return "Especializado" 
            print("❌ Opción no válida. Elija 1, 2 o 3.") 
 
    def obtener_nivel_tecnico(self): 
        print("\n--- Seleccione la Especialidad Técnica ---") 
        print("1. Sistemas") 
        print("2. Corte") 
        print("3. Electricidad") 
        while True: 
            opc_esp = input("Opción (1-3): ").strip() 
            if opc_esp == "1": esp = "Sistemas"; break 
            elif opc_esp == "2": esp = "Corte"; break 
            elif opc_esp == "3": esp = "Electricidad"; break 
            print("❌ Opción no válida. Elija 1, 2 o 3.")
            
        print("\n--- Seleccione el Nivel Técnico ---") 
        print("1. Técnico Básico") 
        print("2. Auxiliar") 
        while True: 
            opc_niv = input("Opción (1-2): ").strip() 
            if opc_niv == "1": niv = "Técnico Básico"; break 
            elif opc_niv == "2": niv = "Auxiliar"; break 
            print("❌ Opción no válida. Elija 1 o 2.") 
             
        return f"{esp} - {niv}" 
 
    def registrar_alumno(self): 
        print(f"\n--- REGISTRAR NUEVO ALUMNO ---") 
        nombre = input("Nombre completo del alumno: ").strip().title() 
         
        # Obtenemos la edad con la función de validación 
        edad = self.obtener_edad() 
         
        # Selección de Área Principal 
        print("\n--- Seleccione el Área ---") 
        print("1. Humanística - Secundaria") 
        print("2. Técnica") 
         
        while True: 
            opc_area = input("Opción (1-2): ").strip() 
            if opc_area == "1": 
                area = "Humanística - Secundaria" 
                nivel_especialidad = self.obtener_nivel_humanistico() 
                break 
            elif opc_area == "2": 
                area = "Técnica" 
                nivel_especialidad = self.obtener_nivel_tecnico() 
                break 
            else: 
                print("❌ Opción no válida. Marque 1 o 2.") 
 
        # Aquí ya no se saltará la dirección 
        print("") # Salto de línea estético 
        direccion = input("Dirección de domicilio: ").strip() 
 
        # Crear y guardar el alumno 
        nuevo_alumno = Alumno(nombre, edad, area, nivel_especialidad, direccion) 
        self.lista_alumnos.append(nuevo_alumno) 
        print(f"\n❌ ¡Alumno '{nombre}' registrado con éxito!") 
 
    def mostrar_alumnos(self): 
        print(f"\n--- LISTA DE ALUMNOS EN {self.nombre_escuela.upper()} ---") 
        if not self.lista_alumnos: 
            print("No hay alumnos registrados todavía.") 
        else: 
            for i, alumno in enumerate(self.lista_alumnos, start=1): 
                print(f"{i}. {alumno}") 

    def buscar_alumno(self): 
        print(f"\n--- BUSCAR ALUMNO ---") 
        if not self.lista_alumnos: 
            print("La lista está vacía.") 
            return 
 
        busqueda = input("Introduce el nombre del alumno a buscar: ").strip().lower() 
        encontrados = [al for al in self.lista_alumnos if busqueda in al.nombre.lower()] 
 
        if encontrados: 
            print(f"\n❌ Se encontraron {len(encontrados)} coincidencia(s):") 
            for alumno in encontrados: 
                print(f" -> {alumno}") 
        else: 
            print(f"❌ No se encontró ningún alumno con el nombre '{busqueda}'.") 
 
 
# --- MENÚ PRINCIPAL --- 
def menu(): 
    escuela = UnidadEducativa("Mi Unidad Educativa") 
     
    while True: 
        print("\n=========================================") 
        print("  SISTEMA DE REGISTRO ESCOLAR") 
        print("=========================================") 
        print("1. Registrar Alumno") 
        print("2. Mostrar Todos los Alumnos") 
        print("3. Buscar Alumno por Nombre") 
        print("4. Salir") 
        print("=========================================") 
         
        opcion = input("Seleccione una opción (1-4): ").strip() 
 
        if opcion == "1": 
            escuela.registrar_alumno() 
        elif opcion == "2": 
            escuela.mostrar_alumnos() 
        elif opcion == "3": 
            escuela.buscar_alumno() 
        elif opcion == "4": 
            print("\nSaliendo del sistema...") 
            break 
        else: 
            print("❌ Opción no válida. Por favor, intente de nuevo.") 
 
if __name__ == "__main__": 
    menu()