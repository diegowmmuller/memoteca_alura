import api from './api.js';

const listaPensamentos = document.getElementById('lista-pensamentos');

const ui = {
	async preencherFormulario(pensamentoId) {
		const pensamento = await api.buscarPensamentoPorId(pensamentoId);
		document.getElementById('pensamento-id').value = pensamentoId;
		document.getElementById('pensamento-conteudo').value = pensamento.conteudo;
		document.getElementById('pensamento-autoria').value = pensamento.autoria;
	},

	async renderizarPensamentos() {
		listaPensamentos.innerHTML = '';

		try {
			const pensamentos = await api.buscarPensamentos();

			if (!pensamentos || pensamentos.length === 0) {
				ui.renderizarEstadoVazio();
				return;
			}

			pensamentos.forEach((p) => ui.adicionarPensamentoNaLista(p));
		} catch (error) {
			console.log(error);
		}
	},

	adicionarPensamentoNaLista(pensamento) {
		const li = document.createElement('li');
		li.setAttribute('data-id', pensamento.id);
		li.classList.add('li-pensamento');

		const iconeAspas = document.createElement('img');
		iconeAspas.src = './assets/imagens/aspas-azuis.png';
		iconeAspas.alt = 'Aspas azuis';
		iconeAspas.classList.add('icone-aspas');

		const pensamentoConteudo = document.createElement('div');
		pensamentoConteudo.textContent = pensamento.conteudo;
		pensamentoConteudo.classList.add('pensamento-conteudo');

		const pensamentoAutoria = document.createElement('div');
		pensamentoAutoria.textContent = pensamento.autoria;
		pensamentoAutoria.classList.add('pensamento-autoria');

		const botaoEditar = document.createElement('button');
		botaoEditar.classList.add('botao-editar');

		const botaoExcluir = document.createElement('button');
		botaoExcluir.classList.add('botao-excluir');

		botaoExcluir.onclick = async () => {
			try {
				await api.excluirPensamento(pensamento.id);
				ui.renderizarPensamentos();
			} catch (error) {
				console.log(error);
				alert('Erro ao excluir pensamento');
			}
		};

		botaoEditar.onclick = () => {
			ui.preencherFormulario(pensamento.id);
		};

		const iconeEditar = document.createElement('img');
		iconeEditar.src = './assets/imagens/icone-editar.png';
		iconeEditar.alt = 'editar';
		botaoEditar.appendChild(iconeEditar);

		const iconeExcluir = document.createElement('img');
		iconeExcluir.src = './assets/imagens/icone-excluir.png';
		iconeExcluir.alt = 'excluir';
		botaoExcluir.appendChild(iconeExcluir);

		const icones = document.createElement('div');
		icones.classList.add('icones');
		icones.appendChild(botaoEditar);
		icones.appendChild(botaoExcluir);

		li.appendChild(iconeAspas);
		li.appendChild(pensamentoConteudo);
		li.appendChild(pensamentoAutoria);
		li.appendChild(icones);
		listaPensamentos.appendChild(li);
	},
	renderizarEstadoVazio() {
		const div = document.createElement('div');
		div.classList.add('estado-vazio');

		const mensagem = document.createElement('p');
		mensagem.textContent =
			'Nada por aqui ainda, que tal compartilhar alguma ideia?';

		const img = document.createElement('img');
		img.src = './assets/imagens/lista-vazia.png';

		div.appendChild(mensagem);
		div.appendChild(img);

		listaPensamentos.appendChild(div);
	},
};

export default ui;
