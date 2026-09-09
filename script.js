document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Rolagem Suave para os links do menu
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // 2. Animação de Surgimento ao Rolar (Intersection Observer)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });

    // 3. Lógica do FAQ (Acordeão)
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            item.classList.toggle('active');
        });
    });

    // 4. Calculadora Interativa de Payback
    const calcBtn = document.getElementById('calc-btn');
    if (calcBtn) {
        calcBtn.addEventListener('click', () => {
            const investimento = parseFloat(document.getElementById('investimento').value);
            const lucro = parseFloat(document.getElementById('lucro').value);
            const resultDiv = document.getElementById('calc-result');

            if (isNaN(investimento) || isNaN(lucro) || investimento <= 0 || lucro <= 0) {
                resultDiv.style.display = 'block';
                resultDiv.innerHTML = '<span style="color: #ff6b6b;">Por favor, insira valores válidos maiores que zero.</span>';
                return;
            }

            const meses = (investimento / lucro).toFixed(1);
            resultDiv.style.display = 'block';
            resultDiv.innerHTML = `Tempo estimado para retorno do investimento (Payback): <strong>${meses} meses</strong>.`;
        });
    }
});