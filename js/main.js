import ui from './ui.js';
import api from './api.js';

const btnCancelar = document.querySelector('#botao-cancelar');

document.addEventListener('DOMContentLoaded', () => {
	ui.renderizarPensamentos();

	const formularioPensamento = document.getElementById('pensamento-form');
	formularioPensamento.addEventListener('submit', manipularSubmicaoFormulario);
});

btnCancelar.addEventListener('click', limparDadosDoFormulario);

async function manipularSubmicaoFormulario(event) {
	event.preventDefault();
	const id = document.getElementById('pensamento-id').value;
	const conteudo = document.getElementById('pensamento-conteudo').value;
	const autoria = document.getElementById('pensamento-autoria').value;

	try {
		if (id) {
			await api.editarPensamento({ id, conteudo, autoria });
		} else {
			await api.salvarPensamento({ conteudo, autoria });
		}

		ui.renderizarPensamentos();
	} catch (error) {
		alert('Erro ao salvar pensamento');
		console.log(error);
	}
}

function limparDadosDoFormulario() {
	const conteudo = document.querySelector('#pensamento-conteudo');
	conteudo.value = '';
	const autoria = document.querySelector('#pensamento-autoria');
	autoria.value = '';
}
