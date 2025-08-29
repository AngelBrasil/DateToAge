//Obtiene fecha
const dateBirth: Date = new Date();

//Ingresa día
dateBirth.setDate(28);
//Ingresa mes menos uno
dateBirth.setMonth(2);
//Ingresa año
dateBirth.setFullYear(1985);

//Funcion que obtiene los años de vida a partir de la fecha de nacimiento
const yearOfLive = (dateBirth:Date) =>{
    //Dia actual
    const today: Date = new Date();
    
    //Valida año
    let yearLive: number = 0;
    //Si es año menor al actual
    if (dateBirth.getFullYear() <= today.getFullYear()){
        //Resta año actual menos año de nacimiento
        yearLive = today.getFullYear() - dateBirth.getFullYear();

        //Si el mes es diferente al mes actual
        if (dateBirth.getMonth() > today.getMonth()){
            //Resta uno a la diferencia de años
            yearLive -= 1;
        }
        // Si mes es igual pero el dia actual es mayor a dia de nacimiento
        else if (dateBirth.getMonth() == today.getMonth() && dateBirth.getDate() > today.getDate() ){
            // Resta uno a la diferencia de años
            yearLive -= 1;
        }
        // Muestra resultado
        console.log("Usted tiene " + yearLive + " años de vida... fecha de nacimiento " + dateBirth.getDate() + "/" + (dateBirth.getMonth() + 1) + "/" + dateBirth.getFullYear())
    }
    // Si el año de vida es igual al año actual
    else if (dateBirth.getFullYear() == today.getFullYear()){
        // Tiene cero años de vida
        console.log("Usted tiene cero años de vida... fecha de nacimiento " + dateBirth.getDate() + "/" + (dateBirth.getMonth() + 1) + "/" + dateBirth.getFullYear())
    }
    // Si el año de nacimiento es mayor al año actual
    else{
        //Error no puede ser mayor el año de nacimiento al año actual
        console.error("Error en la fecha de nacimiento, es mayor al año actual")
    }
}

//Ejecuta funcion
yearOfLive(dateBirth);