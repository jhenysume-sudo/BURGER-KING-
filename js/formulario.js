function mostrarSucursales() {

    const ciudad = document.getElementById("ciudad").value;
    const sucursal = document.getElementById("sucursal");

    sucursal.innerHTML = '<option>Seleccione la sucursal más cercana</option>';

    if(ciudad === "lapaz"){

        sucursal.innerHTML += `
            <option>Calacoto Abierto</option>
            <option>Sopocachi Cerrado</option>
            <option>San Miguel Cerrado</option>
            <option>Centro Abierto</option>
        `;

    }

    else if(ciudad === "santacruz"){

        sucursal.innerHTML += `
            <option>Avenida Busch Cerrado</option>
            <option>Equipetrol Abierto</option>
            <option>Ventura Mall Cerrado</option>
            <option>Plan 3000 Abierto</option>
        `;

    }

    else if(ciudad === "cochabamba"){

        sucursal.innerHTML += `
            <option>Prado Abierto</option>
            <option>Cala Cala Cerrado</option>
            <option>Quillacollo Abierto</option>
            <option>Zona Norte Abierto</option>
        `;

    }

}