const visor = document.querySelector('#visor');
let numero = '0';
let anterior = null;
let operador = null;
let novoNumero = false;

function calcular(a, b, op) {
    switch (op) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        case '/': return b === 0 ? NaN : a / b;
    }
}

function atualizar() {
    visor.textContent = numero.replace('.', ',');
}

function limpar() {
    numero = '0';
    anterior = null;
    operador = null;
    novoNumero = false;
}

function resolver() {
    if (operador === null || novoNumero) return;
    const resultado = calcular(anterior, Number(numero), operador);
    numero = Number.isFinite(resultado)
        ? String(Number(resultado.toPrecision(12)))
        : 'Erro';
    anterior = null;
    operador = null;
    novoNumero = true;
}

function pressionar(tecla) {
    if (tecla === 'C') {
        limpar();
    } else if (/^[0-9]$/.test(tecla) || tecla === ',' || tecla === '.') {
        if (novoNumero || numero === 'Erro') {
            numero = '0';
            novoNumero = false;
        }
        if (tecla === ',' || tecla === '.') {
            if (!numero.includes('.') && !numero.includes('e')) numero += '.';
        } else if (numero.length < 15) {
            numero = numero === '0' ? tecla : numero + tecla;
        }
    } else if (tecla === 'Backspace') {
        if (!novoNumero && numero !== 'Erro') {
            numero = numero.slice(0, -1);
            if (!numero || numero === '-' || !Number.isFinite(Number(numero))) numero = '0';
        }
    } else if (['+', '-', '*', '/'].includes(tecla)) {
        if (numero === 'Erro') return;
        resolver();
        if (numero !== 'Erro') {
            anterior = Number(numero);
            operador = tecla;
            novoNumero = true;
        }
    } else if (tecla === '=') {
        resolver();
    }
    atualizar();
}

document.querySelectorAll('[data-tecla]').forEach(botao => {
    botao.addEventListener('click', () => pressionar(botao.dataset.tecla));
});

document.addEventListener('keydown', evento => {
    if (evento.ctrlKey || evento.metaKey || evento.altKey) return;
    const tecla = evento.key === 'Enter' ? '=' : evento.key === 'Escape' ? 'C' : evento.key;
    if (/^[0-9]$/.test(tecla) || ['+', '-', '*', '/', '=', ',', '.', 'C', 'Backspace'].includes(tecla)) {
        if (evento.key === 'Enter' && evento.target.tagName === 'BUTTON') return;
        evento.preventDefault();
        pressionar(tecla);
    }
});
