document.addEventListener('DOMContentLoaded', () => {
    const btnStart = document.getElementById('btn-start');
    const screenStart = document.getElementById('screen-start');
    const screenQuestion = document.getElementById('screen-question');
    const screenSuccess = document.getElementById('screen-success');

    const btnYes = document.getElementById('btn-yes');
    const btnNo = document.getElementById('btn-no');

    // Transición de la pantalla de inicio a la pregunta
    btnStart.addEventListener('click', () => {
        screenStart.classList.remove('active');
        screenStart.classList.add('hidden');

        setTimeout(() => {
            screenQuestion.classList.remove('hidden');
            screenQuestion.classList.add('active');
        }, 600);
    });

    // Lógica del botón "NO" (La broma)
    // Cuando el ratón pasa por encima, huye a un sitio aleatorio
    const moveBtnNo = () => {
        // En la primera vez, le ponemos posición absoluta para que se mueva por toda la pantalla
        if (btnNo.style.position !== 'absolute') {
            btnNo.style.position = 'absolute';
        }

        // Obtenemos dimensiones para no salirse de la pantalla
        const maxX = window.innerWidth - btnNo.offsetWidth - 20;
        const maxY = window.innerHeight - btnNo.offsetHeight - 20;

        const randomX = Math.floor(Math.random() * maxX);
        const randomY = Math.floor(Math.random() * maxY);

        btnNo.style.left = `${randomX}px`;
        btnNo.style.top = `${randomY}px`;
        btnNo.style.transform = `scale(1.1) rotate(${Math.random() * 20 - 10}deg)`;
    };

    btnNo.addEventListener('mouseover', moveBtnNo);
    // Para móviles (intento de tocar el botón y que se mueva o cambie de idea)
    btnNo.addEventListener('touchstart', (e) => {
        e.preventDefault(); // Evita el click tap
        moveBtnNo();
    });

    // Si de alguna forma consigue hacer click en el NO
    btnNo.addEventListener('click', (e) => {
        e.preventDefault();
        btnNo.textContent = "¡Vale, SÍ!";
        btnNo.classList.remove('btn-danger');
        btnNo.classList.add('btn-success');
        setTimeout(() => goSuccess(), 500);
    });

    // Lógica del botón "SÍ"
    btnYes.addEventListener('click', () => {
        goSuccess();
    });

    function goSuccess() {
        screenQuestion.classList.remove('active');
        screenQuestion.classList.add('hidden');

        setTimeout(() => {
            screenSuccess.classList.remove('hidden');
            screenSuccess.classList.add('active');
            createHearts();
        }, 600);
    }

    // Generar corazones voladores
    function createHearts() {
        for (let i = 0; i < 40; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.classList.add('heart');

                // Posición horizontal aleatoria
                heart.style.left = Math.random() * 100 + 'vw';
                // Duración y tamaño aleatorio
                heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
                heart.style.transform = `scale(${Math.random() * 0.5 + 0.5})`;

                document.body.appendChild(heart);

                // Limpiar del DOM luego de la animación
                setTimeout(() => {
                    heart.remove();
                }, 6000);
            }, i * 150);
        }
    }
});
