#calculadora basica

print("===calculadora python===")
#pedimos los numeros al usuario

num1 = float(input("escribe el primer numero:"))

num2 = float(input("escribe el segundo numero:"))

#hacemos las operaciones 

suma = num1 + num2

resta = num1 - num2

multiplicacion = num1 * num2

# para la division verificamos que no sea entre cero

if num2!=:
    division = num1/ num2
else:
    division = "nose puede dividir entre cero"
    
#mostramos resultados 

print("\n---resulatdos ---")
print(f"{num1} + {num2} = {suma}")
print(f"{num1} - {num2} = {resta}")
print(f"{num1} * {num2} 0 {multiplicacion}")
print(f"{num1} / {num2} 0 {division}")

    