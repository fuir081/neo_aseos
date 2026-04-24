$(document).ready(function () {



    function actualizarAncho() {
        const ancho = $(window).width();


        if (ancho >= 768) {
            $(".hamburger").removeClass("is-active");
            $(".modal-menu").removeClass("ef-menu-respo");
            $(".filtro-g").removeClass("ef-filtro-g ");
        }
    };


    actualizarAncho();

    $(window).on('resize', function () {
        actualizarAncho();
    });
 
    $(".hamburger, .filtro-g").click(function () {
        $(".hamburger").toggleClass("is-active");
        $(".modal-menu").toggleClass("ef-menu-respo");
        $(".filtro-g").toggleClass("ef-filtro-g ");
        return false;
    });


    $(".producto, .filtro-modal-producto, .btn-cerrar").on("click", function () {
        $(".modal-producto").toggleClass("ef-modal-producto");
        $(".filtro-modal-producto").toggleClass("ef-filtro-modal");
        return false;
    });


    $(".li-carro, .filtro-coti, .carro-respo").on("click", function(){
        $(".lista-carro").toggleClass("ef-lista-carro");
        $(".lista-carro .btn-coti").toggleClass("ef-btn-coti");
        $(".filtro-coti").toggleClass("ef-filtro-coti");
    })
    


});