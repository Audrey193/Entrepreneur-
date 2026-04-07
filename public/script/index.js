document.addEventListener('DOMContentLoaded', () => {

    const main = document.getElementById('main')
    const formdiv = document.getElementById('formdiv')
    const submitdiv = document.getElementById('submitdiv')
    const commencez = document.getElementById('commencez')
    const continuer = document.getElementById('continuer')

    commencez.addEventListener('click', () =>{
        
        main.classList.add('caché')
        formdiv.classList.remove('caché')

    })

    continuer.addEventListener('click', () =>{

        formdiv.classList.add('caché')
        submitdiv.classList.remove('caché')


    })



})