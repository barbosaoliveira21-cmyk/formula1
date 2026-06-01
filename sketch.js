// Variáveis do jogador
let jogadorX;
let jogadorY;
let jogadorLargura = 60;
let jogadorAltura = 40;

// Variáveis do item caindo
let itemX;
let itemY;
let itemVelocidade = 4;
let itemTipo; // 0 para item bom, 1 para item ruim

// Pontuação e Estado do Jogo
let pontos = 0;
let jogoAtivo = true;

function setup() {
  createCanvas(600, 400);
  resetarItem();
  jogadorX = width / 2 - jogadorLargura / 2;
  jogadorY = height - 60;
}

function draw() {
  background(135, 206, 235); // Céu azul claro

  if (jogoAtivo) {
    // 1. Desenhar o cenário (Chão verde da fazenda)
    fill(34, 139, 34); // Verde grama
    rect(0, height - 30, width, 30);

    // 2. Movimentação do jogador (Setas Esquerda e Direita)
    if (keyIsDown(LEFT_ARROW) && jogadorX > 0) {
      jogadorX -= 6;
    }
    if (keyIsDown(RIGHT_ARROW) && jogadorX < width - jogadorLargura) {
      jogadorX += 6;
    }

    // 3. Desenhar o jogador (Representado como um tratorzinho ou cesta)
    fill(220, 20, 60); // Vermelho
    rect(jogadorX, jogadorY, jogadorLargura, jogadorAltura, 5);
    fill(50);
    ellipse(jogadorX + 15, jogadorY + jogadorAltura, 15, 15); // Roda esquerda
    ellipse(jogadorX + 45, jogadorY + jogadorAltura, 15, 15); // Roda direita

    // 4. Movimentação do item caindo
    itemY += itemVelocidade;

    // 5. Desenhar o item baseado no tipo
    if (itemTipo === 0) {
      fill(0, 191, 255); // Azul para Gota d'água (Preservação)
      ellipse(itemX, itemY, 20, 20);
    } else {
      fill(139, 69, 19); // Marrom para Lixo/Poluição
      rect(itemX - 10, itemY - 10, 20, 20);
    }

    // 6. Verificar colisão com o chão (Se o item passar batido)
    if (itemY > height - 30) {
      if (itemTipo === 0) {
        // Se deixou passar uma gota de água boa, perde ponto
        pontos -= 5;
      }
      resetarItem();
    }

    // 7. Verificar colisão com o jogador
    if (itemY + 10 >= jogadorY && itemX >= jogadorX && itemX <= jogadorX + jogadorLargura) {
      if (itemTipo === 0) {
        pontos += 10; // Item bom dá pontos
        itemVelocidade += 0.2; // Aumenta a dificuldade aos poucos
      } else {
        pontos -= 15; // Item ruim tira pontos
      }
      resetarItem();
    }

    // 8. Exibir Pontuação
    fill(0);
    textSize(18);
    textAlign(LEFT);
    text("Pontos da Sustentabilidade: " + pontos, 20, 30);

    // Condição de vitória ou fim do jogo educativo
    if (pontos >= 100) {
      jogoAtivo = false;
    }
    
  } else {
    // Tela de Parabéns / Mensagem do Agrinho
    fill(34, 139, 34);
    rect(0, 0, width, height);
    
    fill(255);
    textAlign(CENTER);
    textSize(28);
    text("Parabéns, Defensor da Natureza!", width / 2, height / 2 - 40);
    
    textSize(16);
    text("Você coletou recursos limpos e protegeu a fazenda do Agrinho.\nPráticas sustentáveis garantem o futuro do nosso campo!", width / 2, height / 2 + 10);
    
    textSize(14);
    text("Pressione 'R' para jogar novamente", width / 2, height / 2 + 80);
  }
}

// Função para resetar a posição do item no topo da tela
function resetarItem() {
  itemX = random(20, width - 20);
  itemY = 0;
  // Define aleatoriamente se o item será bom (0) ou ruim (1)
  // 70% de chance de ser bom, 30% de ser ruim
  if (random(1) > 0.3) {
    itemTipo = 0; 
  } else {
    itemTipo = 1;
  }
}

// Reiniciar o jogo caso o jogador queira
function keyPressed() {
  if ((key === 'r' || key === 'R') && !jogoAtivo) {
    pontos = 0;
    itemVelocidade = 4;
    jogoAtivo = true;
    resetarItem();
  }
}