
Atividade Avaliativa para a Prova N2
Aluna: Thaís Silveira Borges Teixeira  
Professor: Victor 
Curso: Ciências da Computação – 7º Período

Atividade Técnica 2 – Corrida da Raposinha Interativa


Visão Geral do Sistema
Este Web App oferece um ambiente interativo em 2D no Canvas HTML5, simulando a corrida de um personagem animado (“Ligeirinho”) dentro de um cenário com obstáculos. O usuário pode clicar no personagem para ativar reações animadas e interagir com a cena de forma lúdica.
Funcionalidades principais:
•	Personagem se move em trajetória elíptica automaticamente;
•	Clique interativo dispara reação do personagem (pulinho e tremida);
•	Balão de fala exibindo a mensagem “Você me pegou!”;
•	Obstáculos distribuídos pelo cenário;
•	Título da cena exibido na tela com fonte estilizada;
•	Animação contínua e fluida utilizando requestAnimationFrame.
Arquitetura
1.	index.html
o	Contém o <canvas> para renderização da cena;
o	<div> para o balão de fala;
o	Estrutura básica do título da tela.
2.	style.css
o	Define a aparência do Canvas e do balão;
o	Estiliza a mensagem animada e o título;
o	Inclui animação de “queda do balão” com CSS.
3.	main.js
o	Gerencia a lógica de movimentação do personagem;
o	Atualiza posição do personagem em tempo real;
o	Detecta cliques para disparar reações animadas;
o	Controla obstáculos e animações do balão;
o	Mantém renderização fluida e animações combinadas (pulinho + tremida + balão).

Dificuldades Encontradas
1.	Manter o balão preso ao personagem: Ajustar posição dinâmica do balão de fala para que siga corretamente o personagem em movimento.
2.	Animações combinadas: Implementar pulinho, tremida e queda do balão sem que houvesse travamentos ou sobreposição incorreta.
3.	Detecção de clique precisa: Ajustar hitbox do personagem para uma interação confortável.
4.	Renderização fluida do Canvas: Garantir que todas as animações, título e obstáculos rodassem simultaneamente sem perda de desempenho.


