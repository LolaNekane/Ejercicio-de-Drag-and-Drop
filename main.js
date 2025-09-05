window.addEventListener('DOMContentLoaded', () => {

    // Seleccionar elementos del Dom
    let inventarioDom = document.querySelector('.main__inventario');
    let cajas = document.querySelectorAll('.inventario__caja');
    let estanteriaDom = document.querySelectorAll('.almacen__estanteria');

    // Poner un id unico a cada caja movible
    cajas.forEach((caja, i) => {
        caja.setAttribute('id', 'caja'+i);

        caja.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('id', e.target.id)
        })
    });

    // Establecer cada hueco de la estanteria como un hueco donde puedo soltar un elemento
    estanteriaDom.forEach((estanteria, i) => {
        estanteria.addEventListener('dragover', e => {
            e.preventDefault();
        })

        estanteria.addEventListener('drop', e => {
            e.preventDefault();

            let cajaId = e.dataTransfer.getData('id');

            if(cajaId && cajaId != '') {
                let caja = document.querySelector('#'+cajaId);

                if(estanteria.lastChild == null) {
                    e.target.appendChild(caja);
                    estanteria.style.boxShadow = 'none';
                    estanteria.style.opacity = 1;
                } else {
                    alert('Esta ocupado, elige otra que este vacía')
                }

                estanteriaDom.forEach(estanteria => {
                    if(estanteria.lastChild == null){
                        estanteria.style.boxShadow = '0px 0px 8px gray inset';

                    }
                })

                if(inventarioDom.innerHTML.trim() == '') {
                    alert('Todas las cajas han sido guardadas')
                }
            }
        })
    })
})