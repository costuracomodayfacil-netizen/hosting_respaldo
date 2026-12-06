#lista de tareas simples

print("=== mi lista de tareas ===")

tareas = []# lista vacia para guardar tareas

# pedimos 3 tareas

for i in range(3):
    tarea = input(f"escribe la tarea {i+1}:")
    tareas.append(tarea)#.append agrega la tarea a la lista
    
    #mostramos todas las tareas
    print("\n tus tareas para hoy son:")
    for i in range(len(tareas)):
        print(f"{i+}. {tareas[i]}")
        
    print(f"\n total de tareas: {len(tareas)}")
    
    
    